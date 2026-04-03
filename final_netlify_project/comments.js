import { marked } from 'marked';
import DOMPurify from 'dompurify';
import { showNotification } from './js/notifications.js';

import { commentsElements } from './js/comments/comments-dom-elements.js';
import { renderComment } from './js/comments/comments-ui-renderer.js';
import { loadCommentsFromApi } from './js/comments/comments-api.js';
import { CommentUploader } from './js/comments/comments-uploader.js';
import { postNewComment } from './js/comments/comments-poster.js';
import { setupRealtimeComments } from './js/comments/comments-realtime.js';

document.addEventListener('DOMContentLoaded', async () => {
    const ui = commentsElements();
    let currentProject;
    let commentsCursor = null;

    // Callback function to handle upload state changes (Fix 3 integration)
    const handleUploadStateChange = (isUploading) => {
        ui.postCommentBtn.disabled = isUploading;
        if (isUploading) {
            ui.postCommentBtn.textContent = 'Uploading...';
        } else {
            ui.postCommentBtn.textContent = 'Post Comment';
        }
    };

    const commentUploader = new CommentUploader(ui.commentImageUpload, ui.imagePreviewsContainer, handleUploadStateChange);

    try {
        currentProject = await window.websim.getCurrentProject();
        if (!currentProject) {
            console.error("Could not get current project.");
            showNotification("Failed to load project information.", "error");
            return;
        }
        await initialLoadComments();
    } catch (error) {
        console.error("Error initializing comments section:", error);
        showNotification("Failed to initialize comments.", "error");
    }

    async function initialLoadComments() {
        const data = await loadCommentsFromApi(currentProject.id, commentsCursor, 10);
        if (!data) return;

        const commentsData = data.data;
        const meta = data.meta;

        if (commentsData.length === 0) {
            ui.commentsList.innerHTML = '<p style="text-align: center; color: var(--text-dark);">No comments yet. Be the first to post!</p>';
            ui.loadMoreCommentsBtn.style.display = 'none';
            return;
        }

        if (ui.commentsList.querySelector('p[style*="No comments yet"]')) {
             ui.commentsList.innerHTML = '';
        }

        commentsData.forEach(item => renderComment(item.comment, ui.commentsList));
        commentsCursor = meta.end_cursor;

        if (meta.has_next_page) {
            ui.loadMoreCommentsBtn.style.display = 'block';
        } else {
            ui.loadMoreCommentsBtn.style.display = 'none';
        }
    }

    ui.postCommentBtn.addEventListener('click', async () => {
        
        if (commentUploader.isUploadPending()) {
            showNotification('Please wait for image uploads to complete.', 'info');
            return;
        }

        const content = ui.newCommentContent.value.trim();
        const creditsValue = ui.newCommentCredits.value.trim();
        let credits = 0;
        const uploadedImageUrls = commentUploader.getUploadedUrls();

        if (!content && uploadedImageUrls.length === 0) {
            showNotification('Please enter some text or upload an image to post a comment.', 'error');
            return;
        }

        if (creditsValue !== '') {
            const parsedCredits = parseInt(creditsValue);
            if (isNaN(parsedCredits) || parsedCredits < 0 || (parsedCredits > 0 && parsedCredits < 10)) {
                showNotification('Tip amount must be 0, or at least 10 credits if greater than 0.', 'error');
                // The button should already be enabled if uploads are finished
                return;
            }
            credits = parsedCredits;
        }

        // Disable button now, before API call
        ui.postCommentBtn.disabled = true;
        ui.postCommentBtn.textContent = 'Posting...';
        showNotification('Posting comment...', 'info');

        try {
            const result = await postNewComment(content, uploadedImageUrls, credits);

            if (result && result.error) {
                showNotification(`Failed to post comment: ${result.error}`, 'error');
            } else {
                showNotification('Comment request sent successfully! Waiting for confirmation...', 'success');
                ui.newCommentContent.value = '';
                ui.newCommentCredits.value = '0';
                commentUploader.clear();
            }
        } catch (error) {
            console.error('Error posting comment:', error);
            showNotification('Failed to post comment. Please try again.', 'error');
        } finally {
            // Restore button state
            if (!commentUploader.isUploadPending()) {
                ui.postCommentBtn.disabled = false;
                ui.postCommentBtn.textContent = 'Post Comment';
            }
        }
    });

    ui.loadMoreCommentsBtn.addEventListener('click', async () => {
        showNotification('Loading more comments...', 'info');
        const data = await loadCommentsFromApi(currentProject.id, commentsCursor, 10);
        if (!data) return;

        const commentsData = data.data;
        const meta = data.meta;

        if (commentsData.length === 0) {
            showNotification('No more comments to load.', 'info');
            ui.loadMoreCommentsBtn.style.display = 'none';
            return;
        }

        commentsData.forEach(item => renderComment(item.comment, ui.commentsList));
        commentsCursor = meta.end_cursor;

        if (!meta.has_next_page) {
            ui.loadMoreCommentsBtn.style.display = 'none';
        }
    });

    setupRealtimeComments(ui.commentsList);
});