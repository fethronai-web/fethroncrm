/**
 * Curved branch connector for `.tree` lists. The forest "fill" path draws along the branch
 * on hover / keyboard focus / active (stroke-dashoffset), the grey path is the resting state.
 */
export function TreeBranch() {
  return (
    <svg className="tree-branch" viewBox="0 0 18 22" width="18" height="22" aria-hidden focusable="false">
      <path className="b-base" d="M1 0V11Q1 19 9 19H18" pathLength={1} />
      <path className="b-fill" d="M1 0V11Q1 19 9 19H18" pathLength={1} />
    </svg>
  );
}
