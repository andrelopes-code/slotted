# Which family to use

Families that answer similar tasks, side by side. Find the row of the task,
then read the page of its family in `{{docsDir}}`. A family missing here has
no near neighbor: `{{docsDir}}/index.md` lists them all.

## Choose a value

| The reader                                               | Family              |
| -------------------------------------------------------- | ------------------- |
| Turns a setting on or off, applied at once               | `switch`            |
| Turns one option of a form on or off, applied on submit  | `checkbox`          |
| Turns on any of a short set, all in view                 | `checkbox-group`    |
| Picks one of a short set in a form, all in view          | `radio-group`       |
| Picks one of a short set side by side, applied at once   | `segmented-control` |
| Keeps formatting or view buttons pressed, one or several | `toggle-group`      |
| Picks from a set the application knows, behind a button  | `select`            |
| Types to filter a list and picks one option              | `combobox`          |
| Types to filter a list and picks several, shown as tags  | `multi-select`      |
| Types values of their own, with no list                  | `tags-input`        |
| Searches people, accounts or other records of a server   | `entity-picker`     |
| Picks from a hierarchy, one level at a time              | `cascader`          |
| Picks from a list that stays open in the page            | `listbox`           |
| Moves items between a list of all and a list of chosen   | `transfer`          |

`tabs` switch between panels of content. A choice that sets a value is one of
the families above.

## Enter a date or a time

| The reader                                     | Family                                                            |
| ---------------------------------------------- | ----------------------------------------------------------------- |
| Types a known date, time or both               | `date-field`, `time-field`, `datetime-field`                      |
| Types it or picks it from a popover            | `date-picker`, `time-picker`, `datetime-picker`                   |
| Sets a start and an end                        | `date-range-picker`, `time-range-picker`, `datetime-range-picker` |
| Picks from a month that stays open in the page | `calendar`                                                        |
| Reads the events of a day, a week or a month   | `event-calendar`                                                  |

## Open something over the page

| What opens                                                      | Family            |
| --------------------------------------------------------------- | ----------------- |
| One task that blocks the page: an edit, a confirmation          | `dialog`          |
| The details of a record, a form or filters, from an edge        | `drawer`          |
| Details or a short form beside a control, the page still usable | `popover`         |
| Commands from a button                                          | `menu`            |
| Commands on a right click or a long press                       | `context-menu`    |
| Commands on a phone, from the bottom edge                       | `action-sheet`    |
| A preview of a link or a person, on hover or focus              | `hover-card`      |
| A short hint about a control, with no link and no control in it | `tooltip`         |
| A tool that stays over the page and moves                       | `floating-panel`  |
| A search over every command and destination                     | `command-palette` |
| A file, at full screen                                          | `media-viewer`    |

## Take, cut and show a picture or a file

| The person                                                           | Family          |
| -------------------------------------------------------------------- | --------------- |
| Sends files, with their progress and their errors                    | `upload`        |
| Cuts, turns or levels a picture: a profile photo, a cover, a logo    | `image-cropper` |
| Opens a file at full screen, with its zoom                           | `media-viewer`  |
| Sees a file that is attached to a record or a message, with its name | `attachment`    |
| Sees a picture in the page                                           | `image`         |
| Sees who a person or a company is                                    | `avatar`        |

`upload` or a file input chooses the picture, and `image-cropper` in a `dialog` cuts it and gives
the file to send.

## Place the action of a screen

| The action                                                        | Family         |
| ----------------------------------------------------------------- | -------------- |
| Is what people come to do, on a phone or over a long list         | `fab`          |
| Heads a page on a wide screen, beside its title                   | `page-header`  |
| Applies to the rows that are selected, or is one of a row of them | `action-bar`   |
| Has a usual way and a few others                                  | `split-button` |
| Is pulled out of one row by a finger                              | `list-item`    |
| Takes the reader back to the top of a long page                   | `fab`          |

## Say something to the reader

| The message                                              | Family                |
| -------------------------------------------------------- | --------------------- |
| Is about one field or one control                        | `inline-message`      |
| Heads a section or a page and stays                      | `alert`               |
| Reports an action that ended, and leaves on its own      | `toast`               |
| Is one of many, kept until it is read                    | `notification-center` |
| Replaces content: empty, no results, an error, a success | `result-state`        |
| Warns that the session ends                              | `session-timeout`     |

## Show a wait or an amount

| What is shown                                   | Family                 |
| ----------------------------------------------- | ---------------------- |
| Content that is loading for the first time      | `skeleton`             |
| A region that reloads and keeps its content     | `loading-overlay`      |
| How far a task has come, or that it runs        | `progress-indicator`   |
| A value against a known range, which is no task | `meter`                |
| Where the reader is in an ordered flow          | `stepper`              |
| A long form in checked steps                    | `wizard`               |
| Imports and exports that run in the background  | `import-export-center` |

## List records

| The records                                                 | Family                  |
| ----------------------------------------------------------- | ----------------------- |
| Are compared across columns, in a report or a short listing | `table`                 |
| Are many, or are edited, grouped or walked cell by cell     | `data-grid`             |
| Stand in a panel or on a narrow screen, as label and value  | `data-list`             |
| Are rows with a title, a line of detail and actions         | `list` with `list-item` |
| Form a hierarchy                                            | `tree`                  |
| Are events in time order                                    | `timeline`              |
| Are one record, as terms and values                         | `description-list`      |

## Draw figures

| The figure                               | Family           |
| ---------------------------------------- | ---------------- |
| One key figure with its change and trend | `stat-card`      |
| A trend the size of a word               | `sparkline`      |
| Series with axes, a legend and a tooltip | `chart`          |
| One status per period, in a row          | `tracker`        |
| An amount of money                       | `amount`         |
| A number whose changes are seen          | `rolling-number` |

## Move through the application

| The destinations                                   | Family              |
| -------------------------------------------------- | ------------------- |
| Three to five, at the bottom of a phone            | `tab-bar`           |
| A column with groups and counts                    | `side-navigation`   |
| The bar at the top, with brand, search and account | `top-navigation`    |
| Sections that open panels of links                 | `navigation-menu`   |
| Views of one record or screen, in place            | `tabs`              |
| The path to the current page                       | `breadcrumb`        |
| The headings of the current page                   | `table-of-contents` |
