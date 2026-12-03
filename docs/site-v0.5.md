# The Third Bet website v0.5

This update brings the task registry, current-revision review queue, activity and credit into one bilingual site. Review rows place submissions needed by another task first. The credit rules and research target follow the project’s existing governance and scope.

## Preview

From the repository root, run `python -m http.server 8000` and open `http://localhost:8000`. See the [desktop task library](v0.5/desktop.png), [mobile view in Chinese](v0.5/mobile.png) and [independent review queue](v0.5/review.png).

## Verification

On Chromium Chrome/158.0.8127.91, the site was served from a loopback HTTP server and loaded the live GitHub issues and open PRs. Browser checks covered these cases.

| Check | Result |
| --- | --- |
| Desktop at 1440 px, with visible keyboard focus, skip link and labeled inputs | Passed |
| Mobile at 390 and 320 px, including Chinese text, navigation and filters | Passed with no horizontal overflow |
| Task search, F02-004 prerequisite link, and sharing a task by URL | Passed |
| Current revision on PR #11 opens review issue #12 and shows the dependency for F02-004 | Passed |
| Hide submissions by a GitHub username and follow the B001 activity record | Passed |
| A merged PR with one eligible label earns credit. Practice, unmerged and multiple-label records are excluded | Passed |
| Block both GitHub requests during refresh | Prior records stay visible and the readiness count becomes unknown |
| Open `review.html` directly | The independent review view opens |
| Initial load makes two public GitHub requests with one page of results per endpoint | Search and navigation make no additional GitHub requests |

To repeat the navigation check, open the site in English and use Tab to reach the skip link. Search for F02-004, open task details, and select F02-003. Open **Reviews**, match PR #11 to its current review issue, then try the author filter. In mobile emulation, choose Chinese and check both widths. To repeat the failure case, block requests to `api.github.com` in the browser’s network tools after loading the page once, then press **Refresh data**.

Revert this site PR to restore the previous website and the standalone review page.
