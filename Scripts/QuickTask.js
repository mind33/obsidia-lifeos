/**
 * QuickTask.js — QuickAdd UserScript
 * Captures a task with optional due date, priority, and context tag,
 * then appends it to 08-Tasks/Task Inbox.md.
 */
module.exports = async (params) => {
    const { quickAddApi: { inputPrompt, suggester }, app } = params;

    // Notice is a global in the Obsidian runtime; provide a console fallback for tests
    const showNotice = (msg) => {
        try { new Notice(msg); } catch (_) { console.log(msg); }
    };

    // 1. Task name (required)
    const taskName = await inputPrompt("📝 Task name");
    if (!taskName) return;

    // 2. Due date (optional — blank to skip)
    const dueDateRaw = await inputPrompt("📅 Due date (YYYY-MM-DD) — leave blank to skip");
    let dueDate = null;
    if (dueDateRaw && /^\d{4}-\d{2}-\d{2}$/.test(dueDateRaw.trim())) {
        const parsed = new Date(dueDateRaw.trim() + "T00:00:00");
        if (!isNaN(parsed.getTime())) {
            dueDate = dueDateRaw.trim();
        }
    }

    // 3. Priority (optional)
    const priorityChoice = await suggester(
        ["⏫ High", "🔼 Medium", "🔽 Low", "— None"],
        ["⏫", "🔼", "🔽", ""]
    );
    const priority = priorityChoice ?? "";

    // 4. Context tag (optional)
    const contextChoice = await suggester(
        ["#health", "#finance", "#career", "#learning", "#project", "#goal", "#personal", "#waiting", "#someday", "— None"],
        ["#health", "#finance", "#career", "#learning", "#project", "#goal", "#personal", "#waiting", "#someday", ""]
    );
    const context = contextChoice ?? "";

    // Build task line
    const parts = [`- [ ] ${taskName}`];
    if (dueDate) parts.push(`📅 ${dueDate}`);
    if (priority) parts.push(priority);
    if (context) parts.push(context);
    const taskLine = parts.join(" ");

    // Append to Task Inbox
    const targetPath = "08-Tasks/Task Inbox.md";
    const file = app.vault.getAbstractFileByPath(targetPath);

    if (!file) {
        showNotice(`❌ Could not find ${targetPath}`);
        return;
    }

    const content = await app.vault.read(file);

    // Insert under "## 📥 Unprocessed Tasks" heading
    const headingMarker = "## 📥 Unprocessed Tasks";
    const headingIndex = content.indexOf(headingMarker);

    let newContent;
    if (headingIndex !== -1) {
        // Find the end of the heading line; if no newline found, append after heading
        const newlineIndex = content.indexOf("\n", headingIndex);
        const afterHeading = newlineIndex !== -1 ? newlineIndex + 1 : content.length;
        newContent =
            content.slice(0, afterHeading) +
            taskLine + "\n" +
            content.slice(afterHeading);
    } else {
        // Fallback: append at end of file
        newContent = content + "\n" + taskLine;
    }

    await app.vault.modify(file, newContent);
    showNotice(`✅ Task added: ${taskName}`);
};
