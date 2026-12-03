export function formatProjectId(id) {
  const trimmed = String(id ?? "").trim();
  if (/^\d+$/.test(trimmed)) return trimmed.padStart(3, "0");
  return trimmed;
}

/**
 * The ID suggested for a new project: one more than the highest numeric
 * project ID in the list (IDs that are not plain numbers are ignored).
 */
export function nextProjectId(projects) {
  let max = 0;
  for (const { projectId } of projects ?? []) {
    const trimmed = String(projectId ?? "").trim();
    if (/^\d+$/.test(trimmed)) max = Math.max(max, Number(trimmed));
  }
  return formatProjectId(String(max + 1));
}
