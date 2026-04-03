export async function loadCommentsFromApi(projectId, cursor = null, first = 10) {
    try {
        const params = new URLSearchParams({ first: first });
        if (cursor) {
            params.append('after', cursor);
        }
        params.append('sort_by', 'created_at');

        const response = await fetch(`/api/v1/projects/${projectId}/comments?${params}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data.comments;
    } catch (error) {
        console.error("Error fetching comments from API:", error);
        return null; // Return null on error to be handled by caller
    }
}

