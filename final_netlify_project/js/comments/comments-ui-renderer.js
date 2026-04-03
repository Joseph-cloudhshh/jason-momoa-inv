import { marked } from 'marked';
import DOMPurify from 'dompurify';

export const formatTimeAgo = (isoString) => {
    const date = new Date(isoString);
    const now = new Date();
    const seconds = Math.round((now.getTime() - date.getTime()) / 1000);
    const minutes = Math.round(seconds / 60);
    const hours = Math.round(minutes / 60);
    const days = Math.round(hours / 24);
    const months = Math.round(days / 30);
    const years = Math.round(days / 365);

    if (seconds < 60) return `${seconds}s ago`;
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 30) return `${days}d ago`;
    if (months < 12) return `${months}mo ago`;
    return `${years}y ago`;
};

export const renderComment = (comment, containerElement, prepend = false) => {
    const commentCard = document.createElement('div');
    commentCard.classList.add('comment-card');

    const commentHtml = DOMPurify.sanitize(marked.parse(comment.raw_content));

    let tipDisplay = '';
    if (comment.card_data && comment.card_data.type === 'tip_comment' && comment.card_data.credits_spent) {
        tipDisplay = `<span class="tip-amount"> Tipped ${comment.card_data.credits_spent} Credits</span>`;
    }

    commentCard.innerHTML = `
        <div class="comment-header">
            <a href="https://websim.com/@${comment.author.username}" target="_blank" rel="noopener noreferrer">
                <img class="comment-author-avatar" src="${comment.author.avatar_url || 'https://images.websim.com/avatar/default'}" alt="${comment.author.username}'s avatar">
            </a>
            <div class="comment-author-info">
                <a href="https://websim.com/@${comment.author.username}" target="_blank" rel="noopener noreferrer">
                    <strong>@${comment.author.username}</strong>
                </a>
                <span class="comment-timestamp">${formatTimeAgo(comment.created_at)}</span>
            </div>
        </div>
        <div class="comment-content">${commentHtml}</div>
        ${tipDisplay}
    `;

    if (prepend) {
        containerElement.prepend(commentCard);
    } else {
        containerElement.appendChild(commentCard);
    }
};

