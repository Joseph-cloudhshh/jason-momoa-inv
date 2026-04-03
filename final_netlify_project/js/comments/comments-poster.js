import { showNotification } from '../notifications.js'; 

export async function postNewComment(content, images, credits) {
    try {
        const commentOptions = {
            content: content,
            images: images
        };

        if (credits && credits >= 10) {
            commentOptions.credits = credits;
        }

        const result = await window.websim.postComment(commentOptions);
        return result; 
    } catch (error) {
        console.error('Error in postNewComment:', error);
        return { error: 'An unexpected error occurred while posting comment.' };
    }
}