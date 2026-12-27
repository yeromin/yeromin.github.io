# Publishing gallery updates

Use a branch and merge a pull request into main for every gallery update. A merged pull request triggers the private gallery backup. Direct pushes skip this trigger.

Append new artwork records to data/artworks.json in addition order. Preserve existing IDs and media URLs. The gallery uses addition order to break ties within each recording date.
