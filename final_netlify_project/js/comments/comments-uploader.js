import { showNotification } from '../notifications.js'; // Relative path to notifications.js

export class CommentUploader {
    constructor(fileInput, previewsContainer, onUploadStateChange) {
        this.fileInput = fileInput;
        this.previewsContainer = previewsContainer;
        this.onUploadStateChange = onUploadStateChange; // Function to notify parent component
        this.uploadedImageFiles = []; // Array of File objects
        this.uploadedImageUrls = []; // Array of URLs from websim.upload
        this.isUploading = false; // New state variable

        this.fileInput.addEventListener('change', this._handleFileSelect.bind(this));
        this.previewsContainer.addEventListener('click', this._handleRemoveImage.bind(this));
    }

    _updateUploadState(uploading) {
        this.isUploading = uploading;
        if (this.onUploadStateChange) {
            this.onUploadStateChange(uploading);
        }
    }

    async _handleFileSelect(event) {
        this._updateUploadState(true); // Start uploading state

        const newFiles = Array.from(event.target.files);
        
        const currentImageCount = this.uploadedImageFiles.length;
        const remainingSlots = 4 - currentImageCount;

        if (remainingSlots <= 0) {
            showNotification('You have already selected the maximum of 4 images.', 'error');
            this.fileInput.value = ''; // Clear file input
            this._updateUploadState(false);
            return;
        }

        const filesToProcess = newFiles.filter(file => file.type.startsWith('image/'));
        const filesToAdd = filesToProcess.slice(0, remainingSlots);

        if (filesToProcess.length > filesToAdd.length) {
            showNotification(`You can only upload a maximum of 4 images. Skipping ${filesToProcess.length - filesToAdd.length} files.`, 'error');
        }

        this.uploadedImageFiles.push(...filesToAdd);
        
        // Clear input value to allow selecting same files again if needed or new ones
        this.fileInput.value = '';

        this._renderPreviews(); // Re-render all previews
        
        if (this.uploadedImageFiles.length > 0) {
            await this._uploadImagesToWebsim();
        } else {
            this.uploadedImageUrls = [];
            this._updateUploadState(false);
        }
    }

    _renderPreviews() {
        this.previewsContainer.innerHTML = ''; // Clear existing previews
        this.uploadedImageFiles.forEach(file => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const previewItem = document.createElement('div');
                previewItem.classList.add('image-preview-item');
                // Use file.name for data-file-name to uniquely identify the file for removal
                previewItem.innerHTML = `
                    <img src="${e.target.result}" alt="Image preview">
                    <button class="remove-image" data-file-name="${file.name}">x</button>
                `;
                this.previewsContainer.appendChild(previewItem);
            };
            reader.readAsDataURL(file);
        });
    }

    async _uploadImagesToWebsim() {
        this._updateUploadState(true); // Ensure state is uploading
        this.uploadedImageUrls = []; // Clear old URLs
        if (this.uploadedImageFiles.length === 0) {
            this._updateUploadState(false);
            return;
        }

        const uploadPromises = this.uploadedImageFiles.map(file => window.websim.upload(file));

        try {
            showNotification('Uploading images...', 'info');
            const urls = await Promise.all(uploadPromises);
            this.uploadedImageUrls = urls;
            showNotification('Images uploaded successfully, ready to attach!', 'success');
        } catch (error) {
            console.error('Error uploading images:', error);
            showNotification('Failed to upload images. Please try again.', 'error');
            this.clear(); // Clear all state on upload failure
        } finally {
            this._updateUploadState(false);
        }
    }

    async _handleRemoveImage(event) {
        if (event.target.classList.contains('remove-image')) {
            const fileNameToRemove = event.target.dataset.fileName;
            
            // Filter out the file to remove
            this.uploadedImageFiles = this.uploadedImageFiles.filter(file => file.name !== fileNameToRemove);
            
            this._renderPreviews(); // Re-render previews based on new files array

            if (this.uploadedImageFiles.length > 0) {
                await this._uploadImagesToWebsim(); // Re-upload remaining files
            } else {
                this.uploadedImageUrls = []; // No files, no URLs
                this.fileInput.value = ''; // Clear file input if no files left
                this._updateUploadState(false);
            }
        }
    }

    getUploadedUrls() {
        return this.uploadedImageUrls;
    }

    isUploadPending() {
        return this.isUploading;
    }

    clear() {
        this.uploadedImageFiles = [];
        this.uploadedImageUrls = [];
        this.previewsContainer.innerHTML = '';
        this.fileInput.value = '';
        this._updateUploadState(false);
    }
}