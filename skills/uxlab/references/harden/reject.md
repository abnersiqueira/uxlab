<!-- Derived from jakubkrehel/skills by Jakub Krehel (MIT), skills/afk/SKILL.md, step "Try to reject it". Modified by uxlab: scoped to a T2 change, edits only what the same session wrote, reported through the gate. See NOTICE. -->
# Reject

Seeing a change work proves the change. It says nothing about what the change broke. This step reads the finished change as someone who wants to send it back, and it closes `harden` at T2, after `uxlab/harden/change-review` has read the diff. T0 and T1 skip it.

## The two sides

The **after** is the working tree as it stands. The **before** is the base of the change (`$BASE` in `uxlab/harden/change-review`). Take it from the first of these that exists:

1. Captures taken before the change (`.uxlab/refs/_before`, or a gate that ran before it) that show the same surface and state.
2. A deployed copy of the base: staging, a preview, production, opened read-only.
3. A separate worktree at `$BASE`, created with the tool the user's instructions name for worktrees, served on another port and removed when done.
4. The code of the base (`git show $BASE:<path>`), with each result marked *inferred*.

A new screen has no before: compare only the existing surfaces it touches.

Never stash, switch, reset or check out in the user's tree: it may hold work that is not yours.

## Try each of these

Match the effort to the reach. A label needs the first line; a shared component or a token needs them all.

1. **Every surface it renders in.** The consumers `change-review` expanded, each with a shot before and after (`$PW validate shots`, same widths and scheme). A shared component checked on one page is unchecked. A difference nobody intended is a finding.
2. **The journeys that cross it.** Reload, back and forward, a deep link into the state, the same path signed out and under a role that sees less, and `--reduced-motion`.
3. **The test without the change.** Where a base worktree exists, run the change's new test there. A test that passes proves nothing: rewrite it, or say what it does cover.
4. **The reason it was made.** Measure again what the brief or the finding measured (the contrast pair, the clicks to finish, the width that broke). No measurable gain means the change is a candidate for removal.

## Each change ends one way

Edit only the lines you wrote in this session. For any other line, and for every change when `reject` runs alone, the verdict is a recommendation and the file stays as it is: uncommitted work cut here cannot be recovered.

- **Kept**: it survived, and the report names the surfaces that were compared.
- **Shrunk**: part of it earned its place. Cut the rest, or recommend the cut, and run line 1 again.
- **Reverted**: it cost more than it gave. Undo it by editing your lines back, or recommend the revert, and keep the numbers: a revert with its evidence is a result.

What the user asked for by name is never reverted here. Report the evidence and let them decide.

Findings take the severity of `references/gate.md` and are *Regression* or *Introduced*, as `change-review` classifies them.

**Done when** every change in the job is on one line of the report as kept, shrunk or reverted (done or recommended) with its evidence, and whatever could not be compared is under "Não verificado".
