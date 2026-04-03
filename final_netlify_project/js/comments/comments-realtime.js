import { renderComment } from './comments-ui-renderer.js';

export const setupRealtimeComments = (commentsListElement) => {
    window.websim.addEventListener('comment:created', (data) => {
        const noCommentsMessage = commentsListElement.querySelector('p[style*="No comments yet"]');
        if (noCommentsMessage) {
            commentsListElement.removeChild(noCommentsMessage);
        }
        renderComment(data.comment, commentsListElement, true);
    });
};

