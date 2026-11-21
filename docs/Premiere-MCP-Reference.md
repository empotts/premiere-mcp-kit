# Premiere MCP Server — Complete Tool & Skill Reference

Dumped 2026-11-19 straight from the live server over JSON-RPC (`initialize`, `tools/list`, `resources/list`, `resources/read`). Each tool has a plain-English summary (written by Claude Haiku) at the top, followed by the full official definition.

| Field | Value |
|---|---|
| Server | Premiere MCP Server |
| Version | 0.0.2 |
| Protocol | 2025-06-18 |
| Capabilities | `{"prompts": {"listChanged": true}, "resources": {"subscribe": false, "listChanged": true}, "tools": {"listChanged": true}}` |
| Tools | 68 |
| Skills (resources) | 9 |
| Resource templates | 0 |
| Prompts | 0 |

**Server instructions:** Connect to Adobe Premiere Pro to inspect projects, sequences, and timelines, and automate common editing and export tasks.

## Contents

- [Skills](#skills)
  - [color-grading](#skill-color-grading)
  - [find-and-organize-media](#skill-find-and-organize-media)
  - [assemble-timeline](#skill-assemble-timeline)
  - [prepare-source-media](#skill-prepare-source-media)
  - [masking](#skill-masking)
  - [working-with-after-effects](#skill-working-with-after-effects)
  - [programmatic-tool-calling](#skill-programmatic-tool-calling)
  - [edit-and-review-sequences](#skill-edit-and-review-sequences)
  - [media-search](#skill-media-search)
- [Tools](#tools)
  - [`addEffects`](#addeffects) — Add Effects
  - [`addGraphics`](#addgraphics) — Add Graphics
  - [`addTracksToSequence`](#addtrackstosequence) — Add Tracks to Sequence
  - [`addTransitions`](#addtransitions) — Add Transitions
  - [`autoReframe`](#autoreframe) — Auto Reframe Sequence
  - [`browseDirectory`](#browsedirectory) — Browse Directory
  - [`copyTrackItemAttributes`](#copytrackitemattributes) — Copy Track Item Attributes
  - [`createBins`](#createbins) — Create Bins
  - [`createMask`](#createmask) — Create Mask
  - [`createMulticamSourceSequence`](#createmulticamsourcesequence) — Create Multicam Source Sequence
  - [`createSequences`](#createsequences) — Create Sequences
  - [`createSubClips`](#createsubclips) — Create Sub Clips
  - [`createSyntheticMedia`](#createsyntheticmedia) — Create Synthetic Media
  - [`createTranscript`](#createtranscript) — Create Transcript
  - [`deleteProjectItems`](#deleteprojectitems) — Delete Project Items
  - [`deleteTrackItems`](#deletetrackitems) — Delete Track Items
  - [`deleteTracks`](#deletetracks) — Delete Tracks
  - [`editColorEffect`](#editcoloreffect) — Edit Color Effect
  - [`editMask`](#editmask) — Edit Mask
  - [`editTranscript`](#edittranscript) — Edit Transcript
  - [`executeMCPScript`](#executemcpscript) — Execute MCP Script
  - [`exportMedia`](#exportmedia) — Export Media
  - [`getAppliedEffects`](#getappliedeffects) — Get Applied Effects
  - [`getAppliedTransitions`](#getappliedtransitions) — Get Applied Transitions
  - [`getAvailableEffects`](#getavailableeffects) — Get Available Effects
  - [`getClipMetadata`](#getclipmetadata) — Get Clip Metadata
  - [`getColorClipMetadata`](#getcolorclipmetadata) — Get Color Clip Metadata
  - [`getColorEffect`](#getcoloreffect) — Get Color Effect
  - [`getColorManagementSettings`](#getcolormanagementsettings) — Get Color Management Settings
  - [`getColorStyles`](#getcolorstyles) — Get Color Styles
  - [`getEditingContext`](#geteditingcontext) — Get Editing Context
  - [`getEffectParams`](#geteffectparams) — Get Effect Parameters
  - [`getExportPresets`](#getexportpresets) — Get Export Presets
  - [`getGraphicsProperties`](#getgraphicsproperties) — Get Graphics Properties
  - [`getInOutPoints`](#getinoutpoints) — Get In/Out Points
  - [`getMarkers`](#getmarkers) — Get Markers
  - [`getMasks`](#getmasks) — Get Masks
  - [`getOpenProjects`](#getopenprojects) — Get Open Projects
  - [`getProgress`](#getprogress) — Get Progress
  - [`getProjectInfo`](#getprojectinfo) — Get Project Info
  - [`getProjectItems`](#getprojectitems) — Get Project Items
  - [`getSequenceStructure`](#getsequencestructure) — Get Sequence Structure
  - [`getTrackItemProperties`](#gettrackitemproperties) — Get Track Item Properties
  - [`getTranscript`](#gettranscript) — Get Transcript
  - [`getTypeScriptDefinitions`](#gettypescriptdefinitions) — Get TypeScript Definitions
  - [`importAfterEffectsProject`](#importaftereffectsproject) — Import After Effects Project
  - [`importFiles`](#importfiles) — Import Files
  - [`insertClipsToSequence`](#insertclipstosequence) — Insert Clips to Sequence
  - [`interpretFootage`](#interpretfootage) — Interpret Footage
  - [`manageMarkers`](#managemarkers) — Manage Markers
  - [`moveOrCopyProjectItems`](#moveorcopyprojectitems) — Move Or Copy Project Items
  - [`moveOrCopyTrackItems`](#moveorcopytrackitems) — Move Or Copy Track Items
  - [`razorTrackItems`](#razortrackitems) — Razor Track Items
  - [`readTextDataFromFile`](#readtextdatafromfile) — Read Text Data from File
  - [`removeEffects`](#removeeffects) — Remove Effects
  - [`removeTransitions`](#removetransitions) — Remove Transitions
  - [`renameProjectItems`](#renameprojectitems) — Rename Project Items
  - [`renderFrame`](#renderframe) — Render Frame
  - [`setColorManagementSettings`](#setcolormanagementsettings) — Set Color Management Settings
  - [`setEffectParameters`](#seteffectparameters) — Set Effect Parameters
  - [`setGraphicsProperties`](#setgraphicsproperties) — Set Graphics Properties
  - [`setInOutPoints`](#setinoutpoints) — Set In/Out Points
  - [`setLabelColors`](#setlabelcolors) — Set Label Colors
  - [`setTrackItemProperties`](#settrackitemproperties) — Set Track Item Properties
  - [`trackMask`](#trackmask) — Track Mask
  - [`trimTrackItems`](#trimtrackitems) — Trim Track Items
  - [`universalSearch`](#universalsearch) — Universal Search
  - [`writeTextDataToFile`](#writetextdatatofile) — Write Text Data to File

## Skills

> Adobe's server sends each skill's description and full text encrypted, and only the Premiere app can decode them. Only the names and URIs are readable, so that's all that's listed here.

| Skill | URI |
|---|---|
| <a id="skill-color-grading"></a>**color-grading** | `skill://premiere/color-grading/SKILL.md` |
| <a id="skill-find-and-organize-media"></a>**find-and-organize-media** | `skill://premiere/find-and-organize-media/SKILL.md` |
| <a id="skill-assemble-timeline"></a>**assemble-timeline** | `skill://premiere/assemble-timeline/SKILL.md` |
| <a id="skill-prepare-source-media"></a>**prepare-source-media** | `skill://premiere/prepare-source-media/SKILL.md` |
| <a id="skill-masking"></a>**masking** | `skill://premiere/masking/SKILL.md` |
| <a id="skill-working-with-after-effects"></a>**working-with-after-effects** | `skill://premiere/working-with-after-effects/SKILL.md` |
| <a id="skill-programmatic-tool-calling"></a>**programmatic-tool-calling** | `skill://premiere/programmatic-tool-calling/SKILL.md` |
| <a id="skill-edit-and-review-sequences"></a>**edit-and-review-sequences** | `skill://premiere/edit-and-review-sequences/SKILL.md` |
| <a id="skill-media-search"></a>**media-search** | `skill://premiere/media-search/SKILL.md` |

[↑ Back to contents](#contents)

## Tools

### addEffects

**Add Effects**

> **In plain English:** Adds one or more effects to a clip, either on the timeline or in the Project panel, and returns an ID for each new effect so you can set its values next. You can add several effects in one go, and the whole batch undoes as one step. Non-legacy effects are preferred over the '(Legacy)' versions unless you ask for one specifically. This changes the project (not read-only); it only adds effects, though the tool is annotated as potentially destructive.
>
> **Key inputs:** Project ID; the clip to target (sequence ID plus clip node ID, or project item ID); the list of effects to add; then use setEffectParameters to set values.

**Official description:** Add one or more effects to a target and return the componentId of each newly-added effect.  Duplicate matchNames are allowed; every entry adds a new component. All adds are executed atomically as a single undoable action. Target a timeline clip (agentProjectId + sequenceId + nodeId) or master clip (agentProjectId + itemId). Prefer non-legacy effects over "(Legacy)" ones unless explicitly requested. Use [`setEffectParameters`](#seteffectparameters) with the returned componentIds to write parameter values.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `preset`, `add`, `effect`, `premiere`

*Input constraint:* Exactly one of: [sequenceId, nodeId] or [itemId].

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Project id from [`getOpenProjects`](#getopenprojects) |
| `effects` | `array<object>` | yes | Effects to add |
| `effects[].matchName` | `string` | yes | Effect matchName from [`getAvailableEffects`](#getavailableeffects) |
| `itemId` | `string` |  | Project item id for master clip target |
| `nodeId` | `integer` |  | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure) (requires sequenceId) |
| `sequenceId` | `string` |  | Sequence id for timeline clip target (requires nodeId) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of effects that failed |
| `results` | `array<object>` | yes | Per-effect results |
| `results[].componentId` | `integer` |  | Component ID of the newly-added effect |
| `results[].error` | `string` |  | Error message if this effect failed |
| `results[].matchName` | `string` |  | Effect matchName |
| `results[].status` | `"ok"` \| `"error"` | yes | Per-effect outcome |
| `successCount` | `integer` | yes | Number of effects applied successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "addEffects",
  "title": "Add Effects",
  "description": "Add one or more effects to a target and return the componentId of each newly-added effect.  Duplicate matchNames are allowed; every entry adds a new component. All adds are executed atomically as a single undoable action. Target a timeline clip (agentProjectId + sequenceId + nodeId) or master clip (agentProjectId + itemId). Prefer non-legacy effects over \"(Legacy)\" ones unless explicitly requested. Use setEffectParameters with the returned componentIds to write parameter values.",
  "inputSchema": {
    "description": "Exactly one of: [sequenceId, nodeId] or [itemId].",
    "properties": {
      "agentProjectId": {
        "description": "Project id from getOpenProjects",
        "type": "string"
      },
      "effects": {
        "description": "Effects to add",
        "items": {
          "properties": {
            "matchName": {
              "description": "Effect matchName from getAvailableEffects",
              "type": "string"
            }
          },
          "required": [
            "matchName"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "itemId": {
        "description": "Project item id for master clip target",
        "type": "string"
      },
      "nodeId": {
        "description": "Track-item nodeId from getSequenceStructure (requires sequenceId)",
        "type": "integer"
      },
      "sequenceId": {
        "description": "Sequence id for timeline clip target (requires nodeId)",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "effects"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of effects that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-effect results",
        "items": {
          "properties": {
            "componentId": {
              "description": "Component ID of the newly-added effect",
              "type": "integer"
            },
            "error": {
              "description": "Error message if this effect failed",
              "type": "string"
            },
            "matchName": {
              "description": "Effect matchName",
              "type": "string"
            },
            "status": {
              "description": "Per-effect outcome",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            }
          },
          "required": [
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of effects applied successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "preset",
      "add",
      "effect",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### addGraphics

**Add Graphics**

> **In plain English:** Adds native graphic items containing text or vertical text to a sequence, or adds text layers to an existing graphic item. New layers use default styling, so you adjust the look afterward. This changes the project (not read-only; annotated as potentially destructive).
>
> **Key inputs:** Project ID; sequence ID; list of graphic items to create or to add layers to.

**Official description:** Add native graphic track items with text or vertical text layers to a sequence, or add text layers to an existing graphic track item. Layers use default styling.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `batch`, `add`, `premiere`, `clip`, `visual`, `create`, `text`, `sequence`

**_meta:** `{"valueCategory": "Clip Placement"}`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `graphicTrackItems` | `array<object>` | yes | Graphic track items to create, or existing ones to add layers to; errors are per item |
| `graphicTrackItems[].duration` | `object` |  | Positive duration |
| `graphicTrackItems[].duration.seconds` | `number` | yes |  |
| `graphicTrackItems[].layers` | `array<object>` | yes | One or more layers to add |
| `graphicTrackItems[].layers[].box` | `object` |  | Paragraph text box size in pixels, both positive; omit for point text |
| `graphicTrackItems[].layers[].box.height` | `number` | yes | Height |
| `graphicTrackItems[].layers[].box.width` | `number` | yes | Width |
| `graphicTrackItems[].layers[].position` | `object` |  | Initial layer position; x and y normalized from 0 through 1. Omitted or {0, 0} uses the native default |
| `graphicTrackItems[].layers[].position.x` | `number` | yes | Horizontal |
| `graphicTrackItems[].layers[].position.y` | `number` | yes | Vertical |
| `graphicTrackItems[].layers[].text` | `string` |  | Initial text content; default empty |
| `graphicTrackItems[].layers[].type` | `"text"` \| `"verticalText"` | yes | Text layer writing direction |
| `graphicTrackItems[].nodeId` | `integer` |  | Existing graphic track item to add layers to |
| `graphicTrackItems[].startTime` | `object` |  | Timeline start |
| `graphicTrackItems[].startTime.seconds` | `number` | yes |  |
| `graphicTrackItems[].trackIndex` | `integer` |  | Video track, free for the whole range; omit to place automatically |
| `sequenceId` | `string` | yes | Project item id of the sequence |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items that failed |
| `results` | `array<object>` | yes | Results in input order |
| `results[].cameraIndex` | `integer` |  | Selected camera slot for multicam video clips |
| `results[].duration` | `object` |  | Duration |
| `results[].duration.seconds` | `number` | yes |  |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].errorCode` | `"invalid_request"` \| `"duplicate_node_id"` \| `"track_not_found"` \| `"track_locked"` \| `"track_unavailable"` \| `"graphic_not_found"` \| `"not_a_graphic"` \| `"source_graphic_unsupported"` \| `"graphic_track_locked"` \| `"internal_error"` |  | Error code when status is error |
| `results[].index` | `integer` | yes | Zero-based input index |
| `results[].layers` | `array<object>` |  | Created layers in request order |
| `results[].layers[].componentId` | `integer` | yes | Layer componentId; stable for the graphic's lifetime |
| `results[].layers[].type` | `"text"` \| `"verticalText"` | yes | Text layer writing direction |
| `results[].nodeId` | `integer` |  | Stable runtime id; use to reference this item in other operations |
| `results[].startTime` | `object` |  | Timeline start |
| `results[].startTime.seconds` | `number` | yes |  |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `results[].trackIndex` | `integer` |  | Track index |
| `successCount` | `integer` | yes | Number of items processed successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "addGraphics",
  "title": "Add Graphics",
  "description": "Add native graphic track items with text or vertical text layers to a sequence, or add text layers to an existing graphic track item. Layers use default styling.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "graphicTrackItems": {
        "description": "Graphic track items to create, or existing ones to add layers to; errors are per item",
        "items": {
          "description": "A new graphic track item (startTime, duration, optional trackIndex), or layers for an existing one (nodeId only). Exactly one of: [nodeId] or [startTime, duration].",
          "properties": {
            "duration": {
              "description": "Positive duration",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "layers": {
              "description": "One or more layers to add",
              "items": {
                "properties": {
                  "box": {
                    "description": "Paragraph text box size in pixels, both positive; omit for point text",
                    "properties": {
                      "height": {
                        "description": "Height",
                        "type": "number"
                      },
                      "width": {
                        "description": "Width",
                        "type": "number"
                      }
                    },
                    "required": [
                      "width",
                      "height"
                    ],
                    "type": "object"
                  },
                  "position": {
                    "description": "Initial layer position; x and y normalized from 0 through 1. Omitted or {0, 0} uses the native default",
                    "properties": {
                      "x": {
                        "description": "Horizontal",
                        "type": "number"
                      },
                      "y": {
                        "description": "Vertical",
                        "type": "number"
                      }
                    },
                    "required": [
                      "x",
                      "y"
                    ],
                    "type": "object"
                  },
                  "text": {
                    "description": "Initial text content; default empty",
                    "type": "string"
                  },
                  "type": {
                    "description": "Text layer writing direction",
                    "enum": [
                      "text",
                      "verticalText"
                    ],
                    "type": "string"
                  }
                },
                "required": [
                  "type"
                ],
                "type": "object"
              },
              "type": "array"
            },
            "nodeId": {
              "description": "Existing graphic track item to add layers to",
              "type": "integer"
            },
            "startTime": {
              "description": "Timeline start",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "trackIndex": {
              "description": "Video track, free for the whole range; omit to place automatically",
              "type": "integer"
            }
          },
          "required": [
            "layers"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "sequenceId": {
        "description": "Project item id of the sequence",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "graphicTrackItems"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "Results in input order",
        "items": {
          "properties": {
            "cameraIndex": {
              "description": "Selected camera slot for multicam video clips",
              "type": "integer"
            },
            "duration": {
              "description": "Duration",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "errorCode": {
              "description": "Error code when status is error",
              "enum": [
                "invalid_request",
                "duplicate_node_id",
                "track_not_found",
                "track_locked",
                "track_unavailable",
                "graphic_not_found",
                "not_a_graphic",
                "source_graphic_unsupported",
                "graphic_track_locked",
                "internal_error"
              ],
              "type": "string"
            },
            "index": {
              "description": "Zero-based input index",
              "type": "integer"
            },
            "layers": {
              "description": "Created layers in request order",
              "items": {
                "properties": {
                  "componentId": {
                    "description": "Layer componentId; stable for the graphic's lifetime",
                    "type": "integer"
                  },
                  "type": {
                    "description": "Text layer writing direction",
                    "enum": [
                      "text",
                      "verticalText"
                    ],
                    "type": "string"
                  }
                },
                "required": [
                  "componentId",
                  "type"
                ],
                "type": "object"
              },
              "type": "array"
            },
            "nodeId": {
              "description": "Stable runtime id; use to reference this item in other operations",
              "type": "integer"
            },
            "startTime": {
              "description": "Timeline start",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            },
            "trackIndex": {
              "description": "Track index",
              "type": "integer"
            }
          },
          "required": [
            "index",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items processed successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "batch",
      "add",
      "premiere",
      "clip",
      "visual",
      "create",
      "text",
      "sequence"
    ],
    "valueCategory": "Clip Placement"
  }
}
```

</details>

[↑ Back to contents](#contents)

### addTracksToSequence

**Add Tracks to Sequence**

> **In plain English:** Adds one or more video, audio, audio submix, or data tracks to a sequence in a single undoable step. You choose how many (1 to 100), where they go (or leave it blank to add them at the end), and for audio tracks the channel layout: mono, stereo, 5.1, or multichannel. This changes the sequence (not read-only).
>
> **Key inputs:** Project ID; sequence ID; track type; number of tracks; insert position; audio channel type for audio tracks.

**Official description:** Adds one or more tracks of the same type to a sequence in a single atomic action. trackType: 'video', 'audio', 'audioSubmix', or 'data'. count: number of tracks to add (default 1). trackIndex: 0-based insertion index (omit to append). audioChannelType (audio/audioSubmix only): 'mono', 'stereo', '5.1', or 'multichannel' (default 'stereo').

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `channel`, `submix`, `add`, `track`, `sequence`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `audioChannelType` | `"mono"` \| `"stereo"` \| `"5.1"` \| `"multichannel"` |  | Channel type for audio and audioSubmix tracks (default stereo) |
| `count` | `integer` |  | Number of tracks to add (default 1, min 1, max 100) |
| `sequenceId` | `string` | yes | Project item id of the target sequence |
| `trackIndex` | `integer` |  | 0-based insertion index within the track type group. Omit to append after the last existing track of the same type. |
| `trackType` | `"video"` \| `"audio"` \| `"audioSubmix"` \| `"data"` | yes | Type of tracks to add |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of tracks that failed (currently always 0) |
| `results` | `array<object>` | yes | Created tracks in creation order, one row per track |
| `results[].error` | `string` |  | Error message if this track failed |
| `results[].status` | `"ok"` \| `"error"` | yes | Per-track outcome |
| `results[].trackIndex` | `integer` | yes | 0-based index of the created track in the sequence |
| `results[].trackType` | `string` | yes | Echoed track type |
| `successCount` | `integer` | yes | Number of tracks created |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "addTracksToSequence",
  "title": "Add Tracks to Sequence",
  "description": "Adds one or more tracks of the same type to a sequence in a single atomic action. trackType: 'video', 'audio', 'audioSubmix', or 'data'. count: number of tracks to add (default 1). trackIndex: 0-based insertion index (omit to append). audioChannelType (audio/audioSubmix only): 'mono', 'stereo', '5.1', or 'multichannel' (default 'stereo').",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "audioChannelType": {
        "description": "Channel type for audio and audioSubmix tracks (default stereo)",
        "enum": [
          "mono",
          "stereo",
          "5.1",
          "multichannel"
        ],
        "type": "string"
      },
      "count": {
        "description": "Number of tracks to add (default 1, min 1, max 100)",
        "type": "integer"
      },
      "sequenceId": {
        "description": "Project item id of the target sequence",
        "type": "string"
      },
      "trackIndex": {
        "description": "0-based insertion index within the track type group. Omit to append after the last existing track of the same type.",
        "type": "integer"
      },
      "trackType": {
        "description": "Type of tracks to add",
        "enum": [
          "video",
          "audio",
          "audioSubmix",
          "data"
        ],
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "trackType"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of tracks that failed (currently always 0)",
        "type": "integer"
      },
      "results": {
        "description": "Created tracks in creation order, one row per track",
        "items": {
          "properties": {
            "error": {
              "description": "Error message if this track failed",
              "type": "string"
            },
            "status": {
              "description": "Per-track outcome",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            },
            "trackIndex": {
              "description": "0-based index of the created track in the sequence",
              "type": "integer"
            },
            "trackType": {
              "description": "Echoed track type",
              "type": "string"
            }
          },
          "required": [
            "trackType",
            "trackIndex",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of tracks created",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "channel",
      "submix",
      "add",
      "track",
      "sequence",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### addTransitions

**Add Transitions**

> **In plain English:** Places video or audio transitions on clip edges or at track positions in a sequence, using a transition name from the available effects list. You can set duration, alignment, and single-sided behavior for each placement, with top-level values applying to all placements unless overridden. It reports the requested and applied duration and alignment, plus any errors per placement. This changes the project (not read-only).
>
> **Key inputs:** Project ID; sequence ID; transition name; placements (which clip edges or tracks); duration and alignment.

**Official description:** Add video or audio transitions using a matchName from [`getAvailableEffects`](#getavailableeffects). Target each placement by clip edge or track position; placement values override top-level defaults. Returns requested and applied duration/alignment with per-placement errors.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `add`, `transition`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `alignment` | `"center"` \| `"start"` \| `"end"` |  | Default alignment for all placements |
| `allowInsufficientMedia` | `boolean` |  | Use held frames when handles are short; otherwise clamp (default false) |
| `duration` | `object` |  | Default duration for all placements |
| `duration.seconds` | `number` | yes |  |
| `matchName` | `string` | yes | Transition matchName from [`getAvailableEffects`](#getavailableeffects) (video or audio) |
| `placements` | `array<object>` | yes | Explicit transition placements |
| `placements[].alignment` | `"center"` \| `"start"` \| `"end"` |  | Alignment; default "center" |
| `placements[].duration` | `object` |  | Transition duration; default = app preference |
| `placements[].duration.seconds` | `number` | yes |  |
| `placements[].edge` | `"start"` \| `"end"` |  | Which edge of the nodeId clip |
| `placements[].nodeId` | `integer` |  | Clip nodeId (with 'edge') to target that clip's cut |
| `placements[].singleSided` | `boolean` |  | Place on one clip only (requires start/end alignment) |
| `placements[].time` | `object` |  | Cut time for a position target |
| `placements[].time.seconds` | `number` | yes |  |
| `placements[].trackIndex` | `integer` |  | 0-based clip track index for a position target |
| `placements[].trackType` | `"video"` \| `"audio"` |  | Track type for a position target |
| `sequenceId` | `string` | yes | Sequence id from [`getSequenceStructure`](#getsequencestructure) |
| `singleSided` | `boolean` |  | Default singleSided for all placements |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "addTransitions",
  "title": "Add Transitions",
  "description": "Add video or audio transitions using a matchName from getAvailableEffects. Target each placement by clip edge or track position; placement values override top-level defaults. Returns requested and applied duration/alignment with per-placement errors.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "alignment": {
        "description": "Default alignment for all placements",
        "enum": [
          "center",
          "start",
          "end"
        ],
        "type": "string"
      },
      "allowInsufficientMedia": {
        "description": "Use held frames when handles are short; otherwise clamp (default false)",
        "type": "boolean"
      },
      "duration": {
        "description": "Default duration for all placements",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      },
      "matchName": {
        "description": "Transition matchName from getAvailableEffects (video or audio)",
        "type": "string"
      },
      "placements": {
        "description": "Explicit transition placements",
        "items": {
          "properties": {
            "alignment": {
              "description": "Alignment; default \"center\"",
              "enum": [
                "center",
                "start",
                "end"
              ],
              "type": "string"
            },
            "duration": {
              "description": "Transition duration; default = app preference",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "edge": {
              "description": "Which edge of the nodeId clip",
              "enum": [
                "start",
                "end"
              ],
              "type": "string"
            },
            "nodeId": {
              "description": "Clip nodeId (with 'edge') to target that clip's cut",
              "type": "integer"
            },
            "singleSided": {
              "description": "Place on one clip only (requires start/end alignment)",
              "type": "boolean"
            },
            "time": {
              "description": "Cut time for a position target",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "trackIndex": {
              "description": "0-based clip track index for a position target",
              "type": "integer"
            },
            "trackType": {
              "description": "Track type for a position target",
              "enum": [
                "video",
                "audio"
              ],
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "sequenceId": {
        "description": "Sequence id from getSequenceStructure",
        "type": "string"
      },
      "singleSided": {
        "description": "Default singleSided for all placements",
        "type": "boolean"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "matchName",
      "placements"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "add",
      "transition",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### autoReframe

**Auto Reframe Sequence**

> **In plain English:** Makes a copy of a sequence at a different aspect ratio and starts Auto Reframe analysis on its video clips, which tries to keep the subject in frame. You can optionally nest clips first and pick a subject-motion preset. The analysis runs in the background, and the tool returns the new sequence's ID once it has started. This changes the project (not read-only).
>
> **Key inputs:** Project ID; source sequence ID; target aspect ratio; output sequence name; optional motion preset and nest-clips setting.

**Official description:** Create a duplicate of a sequence at a target aspect ratio and apply Auto Reframe to its video clips. The operation optionally nests clips and starts Auto Reframe analysis in the background. Returns the generated sequence project-item ID once analysis has started.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `automation`, `effect`, `sequence`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `aspectRatio` | `object` | yes |  |
| `aspectRatio.denominator` | `integer` | yes | Target aspect-ratio denominator, greater than zero |
| `aspectRatio.numerator` | `integer` | yes | Target aspect-ratio numerator, greater than zero |
| `motionPreset` | `"slow"` \| `"default"` \| `"fast"` |  | Subject-motion preset; defaults to 'default' |
| `nestClips` | `boolean` |  | Nest clips before reframing; defaults to false |
| `outputName` | `string` | yes | Name for the generated sequence |
| `resolution` | `object` |  |  |
| `resolution.height` | `integer` | yes | Target height in pixels, greater than zero |
| `resolution.width` | `integer` | yes | Target width in pixels, greater than zero |
| `sequenceId` | `string` | yes | Source sequence project-item id |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `itemId` | `string` | yes | Generated sequence project-item id |
| `name` | `string` | yes | Generated sequence name |
| `sequenceId` | `string` | yes | Generated sequence project-item id |
| `status` | `string` | yes | 'started' when the sequence is created and background analysis has started |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "autoReframe",
  "title": "Auto Reframe Sequence",
  "description": "Create a duplicate of a sequence at a target aspect ratio and apply Auto Reframe to its video clips. The operation optionally nests clips and starts Auto Reframe analysis in the background. Returns the generated sequence project-item ID once analysis has started.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "aspectRatio": {
        "properties": {
          "denominator": {
            "description": "Target aspect-ratio denominator, greater than zero",
            "type": "integer"
          },
          "numerator": {
            "description": "Target aspect-ratio numerator, greater than zero",
            "type": "integer"
          }
        },
        "required": [
          "numerator",
          "denominator"
        ],
        "type": "object"
      },
      "motionPreset": {
        "description": "Subject-motion preset; defaults to 'default'",
        "enum": [
          "slow",
          "default",
          "fast"
        ],
        "type": "string"
      },
      "nestClips": {
        "description": "Nest clips before reframing; defaults to false",
        "type": "boolean"
      },
      "outputName": {
        "description": "Name for the generated sequence",
        "type": "string"
      },
      "resolution": {
        "properties": {
          "height": {
            "description": "Target height in pixels, greater than zero",
            "type": "integer"
          },
          "width": {
            "description": "Target width in pixels, greater than zero",
            "type": "integer"
          }
        },
        "required": [
          "width",
          "height"
        ],
        "type": "object"
      },
      "sequenceId": {
        "description": "Source sequence project-item id",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "outputName",
      "aspectRatio"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "itemId": {
        "description": "Generated sequence project-item id",
        "type": "string"
      },
      "name": {
        "description": "Generated sequence name",
        "type": "string"
      },
      "sequenceId": {
        "description": "Generated sequence project-item id",
        "type": "string"
      },
      "status": {
        "description": "'started' when the sequence is created and background analysis has started",
        "type": "string"
      }
    },
    "required": [
      "status",
      "sequenceId",
      "itemId",
      "name"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "automation",
      "effect",
      "sequence",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### browseDirectory

**Browse Directory**

> **In plain English:** Lists the files and folders directly inside a folder on the local computer, with simple details, sorted by name and returned in pages of up to 200 items. Use it to look through a folder's contents, for example before importing media. This is read-only and changes nothing.
>
> **Key inputs:** Absolute folder path; the next-page cursor from the previous result (omit on the first call).

**Official description:** Lists only the immediate children and simple metadata of a local directory at an absolute path, sorted by name in pages of up to 200 entries. Omit cursor on the first call and pass nextCursor back unchanged to retrieve the next page.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `list`, `folder`, `files`, `premiere`

**_meta:** `{"requiresSensitiveApproval": true, "valueCategory": "Read / Inspect"}`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `cursor` | `string` |  | Opaque token from a prior nextCursor; pass unchanged for the next page. |
| `directoryPath` | `string` | yes | Absolute path of the local directory to browse. |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `entries` | `array<object>` | yes | Up to 200 immediate children of directoryPath, sorted by name. |
| `entries[].date` | `integer` |  | Last modification time in milliseconds since the Unix epoch. |
| `entries[].dest` | `string` |  | Stored destination path; present for reference entries and may be relative. |
| `entries[].name` | `string` | yes | Entry name within directoryPath. |
| `entries[].sizeBytes` | `integer` |  | File size in bytes. |
| `entries[].type` | `"folder"` \| `"file"` \| `"ref"` | yes | Entry kind: folder, file, or ref. |
| `hasMore` | `boolean` | yes | Whether more directory entries remain after this page. |
| `nextCursor` | `string` |  | Pass as cursor for the next page; absent when hasMore is false. |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "browseDirectory",
  "title": "Browse Directory",
  "description": "Lists only the immediate children and simple metadata of a local directory at an absolute path, sorted by name in pages of up to 200 entries. Omit cursor on the first call and pass nextCursor back unchanged to retrieve the next page.",
  "inputSchema": {
    "properties": {
      "cursor": {
        "description": "Opaque token from a prior nextCursor; pass unchanged for the next page.",
        "type": "string"
      },
      "directoryPath": {
        "description": "Absolute path of the local directory to browse.",
        "type": "string"
      }
    },
    "required": [
      "directoryPath"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "entries": {
        "description": "Up to 200 immediate children of directoryPath, sorted by name.",
        "items": {
          "properties": {
            "date": {
              "description": "Last modification time in milliseconds since the Unix epoch.",
              "type": "integer"
            },
            "dest": {
              "description": "Stored destination path; present for reference entries and may be relative.",
              "type": "string"
            },
            "name": {
              "description": "Entry name within directoryPath.",
              "type": "string"
            },
            "sizeBytes": {
              "description": "File size in bytes.",
              "type": "integer"
            },
            "type": {
              "description": "Entry kind: folder, file, or ref.",
              "enum": [
                "folder",
                "file",
                "ref"
              ],
              "type": "string"
            }
          },
          "required": [
            "type",
            "name"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "hasMore": {
        "description": "Whether more directory entries remain after this page.",
        "type": "boolean"
      },
      "nextCursor": {
        "description": "Pass as cursor for the next page; absent when hasMore is false.",
        "type": "string"
      }
    },
    "required": [
      "entries",
      "hasMore"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "list",
      "folder",
      "files",
      "premiere"
    ],
    "requiresSensitiveApproval": true,
    "valueCategory": "Read / Inspect"
  }
}
```

</details>

[↑ Back to contents](#contents)

### copyTrackItemAttributes

**Copy Track Item Attributes**

> **In plain English:** Copies effects and settings from one clip to one or more other clips, the same as Copy then Paste Attributes. You can choose which settings to copy (motion, opacity, time remapping, masks, audio panner, video effects, audio effects), and keyframe timing is scaled to fit each destination's length by default. This changes the project (not read-only).
>
> **Key inputs:** Project ID; source sequence ID and source clip node ID; list of destination clips; which attributes to copy.

**Official description:** Copies effects and properties from one track item to one or more others, equivalent to the Copy > Paste Attributes workflow. Source is identified by sourceSequenceId + sourceNodeId. Destinations are an array of {sequenceId, nodeId}. By default all attributes are copied; use the optional 'attributes' object to select a subset: motion, opacity, timeRemapping, masks, audioPanner, videoEffects, audioEffects (all boolean, default true). scaleAttributeTimes (default true) scales keyframes to fit destination duration.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `opacity`, `premiere`, `keyframe`, `masks`, `attributes`, `copy`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `attributes` | `object` |  | Select which attributes to copy. All default to true if omitted. |
| `attributes.audioEffects` | `boolean` |  | Copy user-applied audio effects including Volume (default true) |
| `attributes.audioPanner` | `boolean` |  | Copy audio panner settings (default true) |
| `attributes.masks` | `boolean` |  | Copy unassigned masks (default true) |
| `attributes.motion` | `boolean` |  | Copy Motion intrinsic (default true) |
| `attributes.opacity` | `boolean` |  | Copy Opacity intrinsic (default true) |
| `attributes.timeRemapping` | `boolean` |  | Copy time-remapping keyframes (default true) |
| `attributes.videoEffects` | `boolean` |  | Copy user-applied video effects (default true) |
| `destinations` | `array<object>` | yes | One or more destination track items to paste attributes onto |
| `destinations[].nodeId` | `integer` | yes | nodeId of the destination track item from [`getSequenceStructure`](#getsequencestructure) |
| `destinations[].sequenceId` | `string` | yes | Sequence ID containing the destination track item |
| `scaleAttributeTimes` | `boolean` |  | Scale keyframe times to fit destination clip duration (default true) |
| `sourceNodeId` | `integer` | yes | nodeId of the source track item from [`getSequenceStructure`](#getsequencestructure) |
| `sourceSequenceId` | `string` | yes | Sequence ID containing the source track item |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of destinations that failed |
| `results` | `array<object>` | yes | Per-destination results in input order |
| `results[].error` | `string` |  | Present only when this item could not be modified |
| `results[].nodeId` | `integer` | yes | nodeId of the destination |
| `results[].sequenceId` | `string` | yes | Sequence ID of the destination |
| `results[].status` | `"ok"` \| `"error"` | yes | Per-destination outcome |
| `successCount` | `integer` | yes | Number of destinations updated successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "copyTrackItemAttributes",
  "title": "Copy Track Item Attributes",
  "description": "Copies effects and properties from one track item to one or more others, equivalent to the Copy > Paste Attributes workflow. Source is identified by sourceSequenceId + sourceNodeId. Destinations are an array of {sequenceId, nodeId}. By default all attributes are copied; use the optional 'attributes' object to select a subset: motion, opacity, timeRemapping, masks, audioPanner, videoEffects, audioEffects (all boolean, default true). scaleAttributeTimes (default true) scales keyframes to fit destination duration.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "attributes": {
        "description": "Select which attributes to copy. All default to true if omitted.",
        "properties": {
          "audioEffects": {
            "description": "Copy user-applied audio effects including Volume (default true)",
            "type": "boolean"
          },
          "audioPanner": {
            "description": "Copy audio panner settings (default true)",
            "type": "boolean"
          },
          "masks": {
            "description": "Copy unassigned masks (default true)",
            "type": "boolean"
          },
          "motion": {
            "description": "Copy Motion intrinsic (default true)",
            "type": "boolean"
          },
          "opacity": {
            "description": "Copy Opacity intrinsic (default true)",
            "type": "boolean"
          },
          "timeRemapping": {
            "description": "Copy time-remapping keyframes (default true)",
            "type": "boolean"
          },
          "videoEffects": {
            "description": "Copy user-applied video effects (default true)",
            "type": "boolean"
          }
        },
        "type": "object"
      },
      "destinations": {
        "description": "One or more destination track items to paste attributes onto",
        "items": {
          "properties": {
            "nodeId": {
              "description": "nodeId of the destination track item from getSequenceStructure",
              "type": "integer"
            },
            "sequenceId": {
              "description": "Sequence ID containing the destination track item",
              "type": "string"
            }
          },
          "required": [
            "sequenceId",
            "nodeId"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "scaleAttributeTimes": {
        "description": "Scale keyframe times to fit destination clip duration (default true)",
        "type": "boolean"
      },
      "sourceNodeId": {
        "description": "nodeId of the source track item from getSequenceStructure",
        "type": "integer"
      },
      "sourceSequenceId": {
        "description": "Sequence ID containing the source track item",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sourceSequenceId",
      "sourceNodeId",
      "destinations"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of destinations that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-destination results in input order",
        "items": {
          "properties": {
            "error": {
              "description": "Present only when this item could not be modified",
              "type": "string"
            },
            "nodeId": {
              "description": "nodeId of the destination",
              "type": "integer"
            },
            "sequenceId": {
              "description": "Sequence ID of the destination",
              "type": "string"
            },
            "status": {
              "description": "Per-destination outcome",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            }
          },
          "required": [
            "sequenceId",
            "nodeId",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of destinations updated successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "opacity",
      "premiere",
      "keyframe",
      "masks",
      "attributes",
      "copy"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### createBins

**Create Bins**

> **In plain English:** Creates one or more bins (folders) in the Project panel to organize your media. Bins go in the project root unless you name a parent bin. This changes the project (not read-only).
>
> **Key inputs:** Project ID; list of bin names; optional parent bin ID.

**Official description:** Creates one or more bins (folders) to organize project items. If parentId is omitted, bins are created in the project root.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `organize`, `create`, `folder`, `bin`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `names` | `array<string>` | yes | Bin names to create |
| `parentId` | `string` |  | Destination parent bin id (defaults to root) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of bins that failed (currently always 0) |
| `results` | `array<object>` | yes | Created bins, one row per bin |
| `results[].error` | `string` |  | Error message if this bin failed |
| `results[].itemId` | `string` | yes | Stable project item id; pass to [`getClipMetadata`](#getclipmetadata), moveProjectItems, etc. |
| `results[].name` | `string` | yes | Item display name |
| `results[].parentId` | `string` |  | Id of the containing bin (absent for root-level items) |
| `results[].status` | `"ok"` \| `"error"` | yes | Per-bin outcome |
| `successCount` | `integer` | yes | Number of bins created |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "createBins",
  "title": "Create Bins",
  "description": "Creates one or more bins (folders) to organize project items. If parentId is omitted, bins are created in the project root.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "names": {
        "description": "Bin names to create",
        "items": {
          "type": "string"
        },
        "type": "array"
      },
      "parentId": {
        "description": "Destination parent bin id (defaults to root)",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "names"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of bins that failed (currently always 0)",
        "type": "integer"
      },
      "results": {
        "description": "Created bins, one row per bin",
        "items": {
          "properties": {
            "error": {
              "description": "Error message if this bin failed",
              "type": "string"
            },
            "itemId": {
              "description": "Stable project item id; pass to getClipMetadata, moveProjectItems, etc.",
              "type": "string"
            },
            "name": {
              "description": "Item display name",
              "type": "string"
            },
            "parentId": {
              "description": "Id of the containing bin (absent for root-level items)",
              "type": "string"
            },
            "status": {
              "description": "Per-bin outcome",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            }
          },
          "required": [
            "itemId",
            "name",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of bins created",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "organize",
      "create",
      "folder",
      "bin",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### createMask

**Create Mask**

> **In plain English:** Creates an object mask from points you specify on a frame of a clip, using normalized frame coordinates. The mask starts unattached, and you can attach it as an alpha matte under Opacity or to a parent effect. This changes the project (not read-only; annotated as potentially destructive).
>
> **Key inputs:** Project ID; sequence ID and clip node ID; a time where the object is visible; mask points or segmentation parameters; attach target (alpha matte or parent effect).

**Official description:** Create an object mask from normalized [`renderFrame`](#renderframe) points. Unassigned by default; set asAlphaMatte or a parent component to attach it.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `add`, `create`, `masks`, `selection`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `asAlphaMatte` | `boolean` |  | Attach under Opacity; exclusive with parentComponentId/path |
| `nodeId` | `integer` | yes | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure) |
| `objectMaskParams` | `object` |  | Object segmentation parameters; required when type is object |
| `objectMaskParams.points` | `array<object>` | yes | Normalized frame points: 1 seed (click), 2 opposite rectangle corners, or 3+ polygon vertices |
| `objectMaskParams.points[].x` | `number` | yes | Normalized x, [0,1] |
| `objectMaskParams.points[].y` | `number` | yes | Normalized y, [0,1] |
| `objectMaskParams.qualityMode` | `"sharp"` \| `"smooth"` |  | Edge quality; defaults to smooth. Sharp = binary |
| `parentComponentId` | `integer` |  | Top-level host componentId to attach to; use parentComponentPath for nested hosts |
| `parentComponentPath` | `array<integer>` |  | Host component id path from [`getMasks`](#getmasks)/[`getColorEffect`](#getcoloreffect); preferred for nested hosts |
| `sequenceId` | `string` | yes | Sequence id containing the clip |
| `time` | `object` | yes | Sequence time; use a frame where the object is visible |
| `time.seconds` | `number` | yes |  |
| `type` | `"object"` |  | Creation method; defaults to "object" |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `assigned` | `boolean` | yes | Whether the mask is attached to a rendering host |
| `componentIndex` | `integer` | yes | Mask index on its host |
| `displayName` | `string` | yes | Human-readable mask name |
| `parentComponentId` | `integer` |  | Component ID of the hosting component |
| `parentComponentPath` | `array<integer>` |  | Id chain from the clip's component chain down to the hosting component |
| `parentDisplayName` | `string` |  | Display name of the hosting component |
| `parentEffectMatchName` | `string` |  | matchName of the hosting component |
| `resolvedVia` | `"seedPoint"` \| `"boundaryPoints"` \| `"colorSample"` |  | How the mask was resolved: object seed point, object boundary, or HSL/luminance color sample; omitted for vector masks |
| `time` | `object` | yes | Actual playhead position after the call; may differ from the requested time if that was outside the sequence's valid range |
| `time.seconds` | `number` | yes |  |
| `type` | `"object"` \| `"ellipse"` \| `"rectangle"` \| `"bezier"` \| `"hsl"` \| `"luminance"` \| `"unknown"` | yes | Mask type. Records how the mask was created; editing its path does not change it, so a reshaped ellipse still reports "ellipse" - vectorMaskParams' points are what it currently is |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "createMask",
  "title": "Create Mask",
  "description": "Create an object mask from normalized renderFrame points. Unassigned by default; set asAlphaMatte or a parent component to attach it.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "asAlphaMatte": {
        "description": "Attach under Opacity; exclusive with parentComponentId/path",
        "type": "boolean"
      },
      "nodeId": {
        "description": "Track-item nodeId from getSequenceStructure",
        "type": "integer"
      },
      "objectMaskParams": {
        "description": "Object segmentation parameters; required when type is object",
        "properties": {
          "points": {
            "description": "Normalized frame points: 1 seed (click), 2 opposite rectangle corners, or 3+ polygon vertices",
            "items": {
              "properties": {
                "x": {
                  "description": "Normalized x, [0,1]",
                  "type": "number"
                },
                "y": {
                  "description": "Normalized y, [0,1]",
                  "type": "number"
                }
              },
              "required": [
                "x",
                "y"
              ],
              "type": "object"
            },
            "type": "array"
          },
          "qualityMode": {
            "description": "Edge quality; defaults to smooth. Sharp = binary",
            "enum": [
              "sharp",
              "smooth"
            ],
            "type": "string"
          }
        },
        "required": [
          "points"
        ],
        "type": "object"
      },
      "parentComponentId": {
        "description": "Top-level host componentId to attach to; use parentComponentPath for nested hosts",
        "type": "integer"
      },
      "parentComponentPath": {
        "description": "Host component id path from getMasks/getColorEffect; preferred for nested hosts",
        "items": {
          "description": "Component id",
          "type": "integer"
        },
        "type": "array"
      },
      "sequenceId": {
        "description": "Sequence id containing the clip",
        "type": "string"
      },
      "time": {
        "description": "Sequence time; use a frame where the object is visible",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      },
      "type": {
        "description": "Creation method; defaults to \"object\"",
        "enum": [
          "object"
        ],
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "nodeId",
      "time"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "assigned": {
        "description": "Whether the mask is attached to a rendering host",
        "type": "boolean"
      },
      "componentIndex": {
        "description": "Mask index on its host",
        "type": "integer"
      },
      "displayName": {
        "description": "Human-readable mask name",
        "type": "string"
      },
      "parentComponentId": {
        "description": "Component ID of the hosting component",
        "type": "integer"
      },
      "parentComponentPath": {
        "description": "Id chain from the clip's component chain down to the hosting component",
        "items": {
          "description": "Component ID",
          "type": "integer"
        },
        "type": "array"
      },
      "parentDisplayName": {
        "description": "Display name of the hosting component",
        "type": "string"
      },
      "parentEffectMatchName": {
        "description": "matchName of the hosting component",
        "type": "string"
      },
      "resolvedVia": {
        "description": "How the mask was resolved: object seed point, object boundary, or HSL/luminance color sample; omitted for vector masks",
        "enum": [
          "seedPoint",
          "boundaryPoints",
          "colorSample"
        ],
        "type": "string"
      },
      "time": {
        "description": "Actual playhead position after the call; may differ from the requested time if that was outside the sequence's valid range",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      },
      "type": {
        "description": "Mask type. Records how the mask was created; editing its path does not change it, so a reshaped ellipse still reports \"ellipse\" - vectorMaskParams' points are what it currently is",
        "enum": [
          "object",
          "ellipse",
          "rectangle",
          "bezier",
          "hsl",
          "luminance",
          "unknown"
        ],
        "type": "string"
      }
    },
    "required": [
      "componentIndex",
      "assigned",
      "type",
      "displayName",
      "time"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "add",
      "create",
      "masks",
      "selection",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### createMulticamSourceSequence

**Create Multicam Source Sequence**

> **In plain English:** Builds one or more multicam source sequences, each from two or more source clips, so the camera angles can be switched between. Each sequence takes its settings from its first video clip, so the clip order matters. This changes the project (not read-only).
>
> **Key inputs:** Project ID; list of sequences, each with two or more source clips in the order you want.

**Official description:** Creates one or more multicam source sequences, each from two or more source clips. Each sequence's settings come from its first video clip, so clip order matters.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `create`, `sequence`, `premiere`

**_meta:** `{"valueCategory": "Clip Placement"}`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `sequences` | `array<object>` | yes | Multicam source sequences to create |
| `sequences[].audioChannel` | `integer` |  | 0-based source audio channel to correlate; audio sync only (default 0) |
| `sequences[].clipIds` | `array<string>` | yes | Project item ids of the source clips (two or more). The first video clip supplies the new sequence's settings. |
| `sequences[].name` | `string` |  | Name for the sequence (required, non-empty) |
| `sequences[].parentId` | `string` |  | Destination bin id (defaults to project root) |
| `sequences[].syncMethod` | `string` |  | How to align the angles: start (default), timecode, or audio |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `activatedSequenceId` | `string` |  | Id of the sequence now active in the timeline (the last successfully created one) |
| `createdSequenceIds` | `array<string>` |  | Created sequence ids in creation order (omitted when none were created) |
| `errorCount` | `integer` | yes | Number of items that failed |
| `results` | `array<object>` | yes | Per-sequence creation results in request order |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].errorCode` | `string` |  | Stable machine-readable error code when status is error |
| `results[].index` | `integer` | yes | Index of this entry in the request's sequences array |
| `results[].mode` | `string` |  | Creation mode: media \| empty |
| `results[].name` | `string` |  | Resolved sequence name |
| `results[].parentId` | `string` |  | Resolved destination bin id |
| `results[].sequenceId` | `string` |  | Created sequence unique id (present on success) |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `successCount` | `integer` | yes | Number of items processed successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "createMulticamSourceSequence",
  "title": "Create Multicam Source Sequence",
  "description": "Creates one or more multicam source sequences, each from two or more source clips. Each sequence's settings come from its first video clip, so clip order matters.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "sequences": {
        "description": "Multicam source sequences to create",
        "items": {
          "properties": {
            "audioChannel": {
              "description": "0-based source audio channel to correlate; audio sync only (default 0)",
              "type": "integer"
            },
            "clipIds": {
              "description": "Project item ids of the source clips (two or more). The first video clip supplies the new sequence's settings.",
              "items": {
                "type": "string"
              },
              "type": "array"
            },
            "name": {
              "description": "Name for the sequence (required, non-empty)",
              "type": "string"
            },
            "parentId": {
              "description": "Destination bin id (defaults to project root)",
              "type": "string"
            },
            "syncMethod": {
              "description": "How to align the angles: start (default), timecode, or audio",
              "type": "string"
            }
          },
          "required": [
            "clipIds"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "sequences"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "activatedSequenceId": {
        "description": "Id of the sequence now active in the timeline (the last successfully created one)",
        "type": "string"
      },
      "createdSequenceIds": {
        "description": "Created sequence ids in creation order (omitted when none were created)",
        "items": {
          "type": "string"
        },
        "type": "array"
      },
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-sequence creation results in request order",
        "items": {
          "properties": {
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "errorCode": {
              "description": "Stable machine-readable error code when status is error",
              "type": "string"
            },
            "index": {
              "description": "Index of this entry in the request's sequences array",
              "type": "integer"
            },
            "mode": {
              "description": "Creation mode: media | empty",
              "type": "string"
            },
            "name": {
              "description": "Resolved sequence name",
              "type": "string"
            },
            "parentId": {
              "description": "Resolved destination bin id",
              "type": "string"
            },
            "sequenceId": {
              "description": "Created sequence unique id (present on success)",
              "type": "string"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            }
          },
          "required": [
            "index",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items processed successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "create",
      "sequence",
      "premiere"
    ],
    "valueCategory": "Clip Placement"
  }
}
```

</details>

[↑ Back to contents](#contents)

### createSequences

**Create Sequences**

> **In plain English:** Creates one or more sequences in a single batch. If you give it clip IDs, each sequence is built from that media with settings matching the source; otherwise it creates an empty sequence. It returns sequence IDs for follow-up steps such as editing or adding markers. This changes the project (not read-only).
>
> **Key inputs:** Project ID; list of sequence requests, optionally with the clip IDs to build each one from.

**Official description:** Creates one or more sequences in batch. Provide clipIds to build from media (settings default to matching the source), or omit clipIds for an empty sequence. Returns sequenceId values for immediate follow-up actions like editing or markers.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `create`, `sequence`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `sequences` | `array<object>` | yes | Sequence creation requests |
| `sequences[].audioChannelType` | `string` |  | Audio channel layout: mono, stereo, 5.1, or multichannel. When omitted with clipIds, the source media's channel layout is used. |
| `sequences[].audioSampleRate` | `integer` |  | Audio sample rate in Hz. Must be one of: 32000, 44100, 48000, 88200, 96000. When omitted with clipIds, the source media's sample rate is used. |
| `sequences[].clipIds` | `array<string>` |  | Clip project item ids used to build the sequence (optional; empty creates an empty sequence) |
| `sequences[].frameRate` | `number` |  | Video frame rate in fps. Must be one of: 23.976, 24, 25, 29.97, 30, 48, 50, 59.94, 60. When omitted with clipIds, the source media's frame rate is used. |
| `sequences[].name` | `string` |  | Sequence name (auto-generated when omitted/empty) |
| `sequences[].parentId` | `string` |  | Destination parent bin id (defaults to root) |
| `sequences[].pixelAspectRatio` | `number` |  | Pixel aspect ratio. Must be one of: 1.0, 0.9091, 1.2121, 1.0940, 1.4587, 1.333, 1.5, 2.0. Default 1.0 for square pixels. When omitted with clipIds, the source media's PAR is used. |
| `sequences[].presetPath` | `string` |  | Absolute path to a .sqpreset file used as base settings for empty sequences |
| `sequences[].resolution` | `object` |  | Frame size in pixels |
| `sequences[].resolution.height` | `integer` | yes | Frame height in pixels |
| `sequences[].resolution.width` | `integer` | yes | Frame width in pixels |
| `sequences[].takeAudio` | `boolean` |  | Include audio tracks (default true) |
| `sequences[].takeData` | `boolean` |  | Include data tracks (default false) |
| `sequences[].takeVideo` | `boolean` |  | Include video tracks (default true) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `activatedSequenceId` | `string` |  | Id of the sequence now active in the timeline (the last successfully created one) |
| `createdSequenceIds` | `array<string>` |  | Created sequence ids in creation order (omitted when none were created) |
| `errorCount` | `integer` | yes | Number of items that failed |
| `results` | `array<object>` | yes | Per-sequence creation results in request order |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].errorCode` | `string` |  | Stable machine-readable error code when status is error |
| `results[].index` | `integer` | yes | Index of this entry in the request's sequences array |
| `results[].mode` | `string` |  | Creation mode: media \| empty |
| `results[].name` | `string` |  | Resolved sequence name |
| `results[].parentId` | `string` |  | Resolved destination bin id |
| `results[].sequenceId` | `string` |  | Created sequence unique id (present on success) |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `successCount` | `integer` | yes | Number of items processed successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "createSequences",
  "title": "Create Sequences",
  "description": "Creates one or more sequences in batch. Provide clipIds to build from media (settings default to matching the source), or omit clipIds for an empty sequence. Returns sequenceId values for immediate follow-up actions like editing or markers.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "sequences": {
        "description": "Sequence creation requests",
        "items": {
          "properties": {
            "audioChannelType": {
              "description": "Audio channel layout: mono, stereo, 5.1, or multichannel. When omitted with clipIds, the source media's channel layout is used.",
              "type": "string"
            },
            "audioSampleRate": {
              "description": "Audio sample rate in Hz. Must be one of: 32000, 44100, 48000, 88200, 96000. When omitted with clipIds, the source media's sample rate is used.",
              "type": "integer"
            },
            "clipIds": {
              "description": "Clip project item ids used to build the sequence (optional; empty creates an empty sequence)",
              "items": {
                "type": "string"
              },
              "type": "array"
            },
            "frameRate": {
              "description": "Video frame rate in fps. Must be one of: 23.976, 24, 25, 29.97, 30, 48, 50, 59.94, 60. When omitted with clipIds, the source media's frame rate is used.",
              "type": "number"
            },
            "name": {
              "description": "Sequence name (auto-generated when omitted/empty)",
              "type": "string"
            },
            "parentId": {
              "description": "Destination parent bin id (defaults to root)",
              "type": "string"
            },
            "pixelAspectRatio": {
              "description": "Pixel aspect ratio. Must be one of: 1.0, 0.9091, 1.2121, 1.0940, 1.4587, 1.333, 1.5, 2.0. Default 1.0 for square pixels. When omitted with clipIds, the source media's PAR is used.",
              "type": "number"
            },
            "presetPath": {
              "description": "Absolute path to a .sqpreset file used as base settings for empty sequences",
              "type": "string"
            },
            "resolution": {
              "description": "Frame size in pixels",
              "properties": {
                "height": {
                  "description": "Frame height in pixels",
                  "type": "integer"
                },
                "width": {
                  "description": "Frame width in pixels",
                  "type": "integer"
                }
              },
              "required": [
                "width",
                "height"
              ],
              "type": "object"
            },
            "takeAudio": {
              "description": "Include audio tracks (default true)",
              "type": "boolean"
            },
            "takeData": {
              "description": "Include data tracks (default false)",
              "type": "boolean"
            },
            "takeVideo": {
              "description": "Include video tracks (default true)",
              "type": "boolean"
            }
          },
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "sequences"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "activatedSequenceId": {
        "description": "Id of the sequence now active in the timeline (the last successfully created one)",
        "type": "string"
      },
      "createdSequenceIds": {
        "description": "Created sequence ids in creation order (omitted when none were created)",
        "items": {
          "type": "string"
        },
        "type": "array"
      },
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-sequence creation results in request order",
        "items": {
          "properties": {
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "errorCode": {
              "description": "Stable machine-readable error code when status is error",
              "type": "string"
            },
            "index": {
              "description": "Index of this entry in the request's sequences array",
              "type": "integer"
            },
            "mode": {
              "description": "Creation mode: media | empty",
              "type": "string"
            },
            "name": {
              "description": "Resolved sequence name",
              "type": "string"
            },
            "parentId": {
              "description": "Resolved destination bin id",
              "type": "string"
            },
            "sequenceId": {
              "description": "Created sequence unique id (present on success)",
              "type": "string"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            }
          },
          "required": [
            "index",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items processed successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "create",
      "sequence",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### createSubClips

**Create Sub Clips**

> **In plain English:** Creates one or more subclips (shorter portions) from existing project clips, using in and out points in seconds, or the full clip if you leave both out. Names are generated if you do not give one, and trimming is locked to the subclip edges by default. It returns the new subclip ID for each input. This changes the project (not read-only).
>
> **Key inputs:** Project ID; list of clips with optional in/out points (seconds) and names; restrict-trimming setting.

**Official description:** Creates one or more subclips from existing project clips. inPoint/outPoint define the subrange in seconds; omit both for the full clip. name is auto-generated when omitted. restrict (default true) locks trimming to the subclip boundaries. Returns the new subclip project item id for each input.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `range`, `create`, `subclip`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `clips` | `array<object>` | yes | Ordered list of subclip descriptors |
| `clips[].inPoint` | `object` |  | Source-media in-point.When omitted the subclip starts at the beginning of the source clip. |
| `clips[].inPoint.seconds` | `number` | yes |  |
| `clips[].itemId` | `string` | yes | Project item id of the source clip |
| `clips[].name` | `string` |  | Subclip name. Auto-generated as '<clipName> Subclip' when omitted. |
| `clips[].outPoint` | `object` |  | Source-media out-point. When omitted the subclip extends to the end of the source clip. |
| `clips[].outPoint.seconds` | `number` | yes |  |
| `clips[].restrict` | `boolean` |  | Restricts the trimming of the resulting subclip to the subclip boundaries. Default true. |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `results` | `array<object>` |  | Per-clip results in input order |
| `results[].error` | `string` |  | Present only when this clip could not be processed |
| `results[].itemId` | `string` |  | Echo of input itemId |
| `results[].name` | `string` |  | Name of the created subclip |
| `results[].subClipId` | `string` |  | Project item id of the created subclip |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "createSubClips",
  "title": "Create Sub Clips",
  "description": "Creates one or more subclips from existing project clips. inPoint/outPoint define the subrange in seconds; omit both for the full clip. name is auto-generated when omitted. restrict (default true) locks trimming to the subclip boundaries. Returns the new subclip project item id for each input.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "clips": {
        "description": "Ordered list of subclip descriptors",
        "items": {
          "properties": {
            "inPoint": {
              "description": "Source-media in-point.When omitted the subclip starts at the beginning of the source clip.",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "itemId": {
              "description": "Project item id of the source clip",
              "type": "string"
            },
            "name": {
              "description": "Subclip name. Auto-generated as '<clipName> Subclip' when omitted.",
              "type": "string"
            },
            "outPoint": {
              "description": "Source-media out-point. When omitted the subclip extends to the end of the source clip.",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "restrict": {
              "description": "Restricts the trimming of the resulting subclip to the subclip boundaries. Default true.",
              "type": "boolean"
            }
          },
          "required": [
            "itemId"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "clips"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "results": {
        "description": "Per-clip results in input order",
        "items": {
          "properties": {
            "error": {
              "description": "Present only when this clip could not be processed",
              "type": "string"
            },
            "itemId": {
              "description": "Echo of input itemId",
              "type": "string"
            },
            "name": {
              "description": "Name of the created subclip",
              "type": "string"
            },
            "subClipId": {
              "description": "Project item id of the created subclip",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      }
    },
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "range",
      "create",
      "subclip",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### createSyntheticMedia

**Create Synthetic Media**

> **In plain English:** Creates generated project items: adjustment layer, bars and tone, black video, color matte, transparent video, or counting leader. Items go into a chosen bin or the project root. This changes the project (not read-only).
>
> **Key inputs:** Project ID; list of item types to create; optional target bin ID.

**Official description:** Creates one or more synthetic media project items: adjustmentLayer, barsAndTone, blackVideo, colorMatte, transparentVideo, countingLeader. Items are added to the target bin (defaults to project root).

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `create`, `organize`, `clip`, `media`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `items` | `array<object>` | yes | Synthetic media creation requests |
| `items[].barsAndTone` | `object` |  | Settings used only when type is barsAndTone |
| `items[].barsAndTone.audioToneFormat` | `string` |  | Steady tone vs. per-channel identification tone: steadyTone, identifyChannels (default: steadyTone) |
| `items[].barsAndTone.colorSpace` | `string` |  | Color space: sd, rec709, rec2100Hlg, rec2100Pq (default: rec709) |
| `items[].barsAndTone.identifierFormat` | `string` |  | Identification tone standard: ebuStereo1000Hz, ebuStereo400Hz; used only when audioToneFormat is identifyChannels (default: ebuStereo1000Hz) |
| `items[].barsAndTone.toneAmplitudeDb` | `number` |  | Steady tone amplitude in dB (0 or negative; 0 is full scale), used only when audioToneFormat is steadyTone (default: -12.04) |
| `items[].barsAndTone.toneFrequency` | `number` |  | Steady tone frequency in Hz, used only when audioToneFormat is steadyTone (default: 1000; must not exceed half the audio sample rate) |
| `items[].colorMatte` | `object` |  | Settings used only when type is colorMatte |
| `items[].colorMatte.rgb` | `object` |  | Exact matte color (default: red, i.e. 255,0,0) |
| `items[].colorMatte.rgb.b` | `integer` | yes | Blue, 0-255 |
| `items[].colorMatte.rgb.g` | `integer` | yes | Green, 0-255 |
| `items[].colorMatte.rgb.r` | `integer` | yes | Red, 0-255 |
| `items[].countingLeader` | `object` |  | Settings used only when type is countingLeader |
| `items[].countingLeader.audioCueBlipAtAllSeconds` | `boolean` |  | Play an audio cue blip at every second start (default: false) |
| `items[].countingLeader.audioCueBlipOn2` | `boolean` |  | Play an audio cue blip at the "2" second mark (default: true) |
| `items[].countingLeader.backgroundColor` | `object` |  | Background color (default: 218,218,218) |
| `items[].countingLeader.backgroundColor.b` | `integer` | yes | Blue, 0-255 |
| `items[].countingLeader.backgroundColor.g` | `integer` | yes | Green, 0-255 |
| `items[].countingLeader.backgroundColor.r` | `integer` | yes | Red, 0-255 |
| `items[].countingLeader.lineColor` | `object` |  | Color of the countdown circle and crosshair lines (default: black) |
| `items[].countingLeader.lineColor.b` | `integer` | yes | Blue, 0-255 |
| `items[].countingLeader.lineColor.g` | `integer` | yes | Green, 0-255 |
| `items[].countingLeader.lineColor.r` | `integer` | yes | Red, 0-255 |
| `items[].countingLeader.numeralColor` | `object` |  | Countdown numeral color (default: black) |
| `items[].countingLeader.numeralColor.b` | `integer` | yes | Blue, 0-255 |
| `items[].countingLeader.numeralColor.g` | `integer` | yes | Green, 0-255 |
| `items[].countingLeader.numeralColor.r` | `integer` | yes | Red, 0-255 |
| `items[].countingLeader.targetColor` | `object` |  | Crosshair target color (default: white, i.e. 240,240,240) |
| `items[].countingLeader.targetColor.b` | `integer` | yes | Blue, 0-255 |
| `items[].countingLeader.targetColor.g` | `integer` | yes | Green, 0-255 |
| `items[].countingLeader.targetColor.r` | `integer` | yes | Red, 0-255 |
| `items[].countingLeader.videoCueBlip` | `boolean` |  | Show a video cue blip at the end of the countdown (default: true) |
| `items[].countingLeader.wipeColor` | `object` |  | Color of the wipe that sweeps across the countdown circle each second (default: 160,160,160) |
| `items[].countingLeader.wipeColor.b` | `integer` | yes | Blue, 0-255 |
| `items[].countingLeader.wipeColor.g` | `integer` | yes | Green, 0-255 |
| `items[].countingLeader.wipeColor.r` | `integer` | yes | Red, 0-255 |
| `items[].mediaParams` | `object` |  | Generic media settings, applicable to every type (defaults to the project's own settings when omitted; audioSampleRate only matters for types with an audio component: barsAndTone, countingLeader) |
| `items[].mediaParams.audioSampleRate` | `integer` |  | Audio sample rate in Hz. Must be one of: 32000, 44100, 48000, 88200, 96000. |
| `items[].mediaParams.pixelAspectRatio` | `number` |  | Pixel aspect ratio. Must be one of: 1.0, 0.9091, 1.2121, 1.0940, 1.4587, 1.333, 1.5, 2.0. |
| `items[].mediaParams.resolution` | `object` |  | Frame size in pixels |
| `items[].mediaParams.resolution.height` | `integer` | yes | Frame height in pixels |
| `items[].mediaParams.resolution.width` | `integer` | yes | Frame width in pixels |
| `items[].mediaParams.videoFrameRate` | `number` |  | Video frame rate in fps. Must be one of: 23.976, 24, 25, 29.97, 30, 48, 50, 59.94, 60. |
| `items[].name` | `string` |  | Project item name (defaults to the type's standard display name) |
| `items[].type` | `"adjustmentLayer"` \| `"barsAndTone"` \| `"blackVideo"` \| `"colorMatte"` \| `"transparentVideo"` \| `"countingLeader"` | yes | Synthetic media type to create |
| `targetBinId` | `string` |  | Destination bin id (defaults to project root) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items that failed |
| `results` | `array<object>` | yes | Created synthetic media, one row per item |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].errorCode` | `string` |  | Stable machine-readable error code when status is error |
| `results[].itemId` | `string` |  | Created project item id (present on success) |
| `results[].name` | `string` |  | Created project item name (present on success) |
| `results[].parentId` | `string` |  | Id of the containing bin (absent for root-level items) |
| `results[].status` | `"ok"` \| `"error"` | yes | Per-item outcome |
| `results[].type` | `string` |  | Requested synthetic media type |
| `successCount` | `integer` | yes | Number of items processed successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "createSyntheticMedia",
  "title": "Create Synthetic Media",
  "description": "Creates one or more synthetic media project items: adjustmentLayer, barsAndTone, blackVideo, colorMatte, transparentVideo, countingLeader. Items are added to the target bin (defaults to project root).",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "items": {
        "description": "Synthetic media creation requests",
        "items": {
          "properties": {
            "barsAndTone": {
              "description": "Settings used only when type is barsAndTone",
              "properties": {
                "audioToneFormat": {
                  "description": "Steady tone vs. per-channel identification tone: steadyTone, identifyChannels (default: steadyTone)",
                  "type": "string"
                },
                "colorSpace": {
                  "description": "Color space: sd, rec709, rec2100Hlg, rec2100Pq (default: rec709)",
                  "type": "string"
                },
                "identifierFormat": {
                  "description": "Identification tone standard: ebuStereo1000Hz, ebuStereo400Hz; used only when audioToneFormat is identifyChannels (default: ebuStereo1000Hz)",
                  "type": "string"
                },
                "toneAmplitudeDb": {
                  "description": "Steady tone amplitude in dB (0 or negative; 0 is full scale), used only when audioToneFormat is steadyTone (default: -12.04)",
                  "type": "number"
                },
                "toneFrequency": {
                  "description": "Steady tone frequency in Hz, used only when audioToneFormat is steadyTone (default: 1000; must not exceed half the audio sample rate)",
                  "type": "number"
                }
              },
              "type": "object"
            },
            "colorMatte": {
              "description": "Settings used only when type is colorMatte",
              "properties": {
                "rgb": {
                  "description": "Exact matte color (default: red, i.e. 255,0,0)",
                  "properties": {
                    "b": {
                      "description": "Blue, 0-255",
                      "type": "integer"
                    },
                    "g": {
                      "description": "Green, 0-255",
                      "type": "integer"
                    },
                    "r": {
                      "description": "Red, 0-255",
                      "type": "integer"
                    }
                  },
                  "required": [
                    "r",
                    "g",
                    "b"
                  ],
                  "type": "object"
                }
              },
              "type": "object"
            },
            "countingLeader": {
              "description": "Settings used only when type is countingLeader",
              "properties": {
                "audioCueBlipAtAllSeconds": {
                  "description": "Play an audio cue blip at every second start (default: false)",
                  "type": "boolean"
                },
                "audioCueBlipOn2": {
                  "description": "Play an audio cue blip at the \"2\" second mark (default: true)",
                  "type": "boolean"
                },
                "backgroundColor": {
                  "description": "Background color (default: 218,218,218)",
                  "properties": {
                    "b": {
                      "description": "Blue, 0-255",
                      "type": "integer"
                    },
                    "g": {
                      "description": "Green, 0-255",
                      "type": "integer"
                    },
                    "r": {
                      "description": "Red, 0-255",
                      "type": "integer"
                    }
                  },
                  "required": [
                    "r",
                    "g",
                    "b"
                  ],
                  "type": "object"
                },
                "lineColor": {
                  "description": "Color of the countdown circle and crosshair lines (default: black)",
                  "properties": {
                    "b": {
                      "description": "Blue, 0-255",
                      "type": "integer"
                    },
                    "g": {
                      "description": "Green, 0-255",
                      "type": "integer"
                    },
                    "r": {
                      "description": "Red, 0-255",
                      "type": "integer"
                    }
                  },
                  "required": [
                    "r",
                    "g",
                    "b"
                  ],
                  "type": "object"
                },
                "numeralColor": {
                  "description": "Countdown numeral color (default: black)",
                  "properties": {
                    "b": {
                      "description": "Blue, 0-255",
                      "type": "integer"
                    },
                    "g": {
                      "description": "Green, 0-255",
                      "type": "integer"
                    },
                    "r": {
                      "description": "Red, 0-255",
                      "type": "integer"
                    }
                  },
                  "required": [
                    "r",
                    "g",
                    "b"
                  ],
                  "type": "object"
                },
                "targetColor": {
                  "description": "Crosshair target color (default: white, i.e. 240,240,240)",
                  "properties": {
                    "b": {
                      "description": "Blue, 0-255",
                      "type": "integer"
                    },
                    "g": {
                      "description": "Green, 0-255",
                      "type": "integer"
                    },
                    "r": {
                      "description": "Red, 0-255",
                      "type": "integer"
                    }
                  },
                  "required": [
                    "r",
                    "g",
                    "b"
                  ],
                  "type": "object"
                },
                "videoCueBlip": {
                  "description": "Show a video cue blip at the end of the countdown (default: true)",
                  "type": "boolean"
                },
                "wipeColor": {
                  "description": "Color of the wipe that sweeps across the countdown circle each second (default: 160,160,160)",
                  "properties": {
                    "b": {
                      "description": "Blue, 0-255",
                      "type": "integer"
                    },
                    "g": {
                      "description": "Green, 0-255",
                      "type": "integer"
                    },
                    "r": {
                      "description": "Red, 0-255",
                      "type": "integer"
                    }
                  },
                  "required": [
                    "r",
                    "g",
                    "b"
                  ],
                  "type": "object"
                }
              },
              "type": "object"
            },
            "mediaParams": {
              "description": "Generic media settings, applicable to every type (defaults to the project's own settings when omitted; audioSampleRate only matters for types with an audio component: barsAndTone, countingLeader)",
              "properties": {
                "audioSampleRate": {
                  "description": "Audio sample rate in Hz. Must be one of: 32000, 44100, 48000, 88200, 96000.",
                  "type": "integer"
                },
                "pixelAspectRatio": {
                  "description": "Pixel aspect ratio. Must be one of: 1.0, 0.9091, 1.2121, 1.0940, 1.4587, 1.333, 1.5, 2.0.",
                  "type": "number"
                },
                "resolution": {
                  "description": "Frame size in pixels",
                  "properties": {
                    "height": {
                      "description": "Frame height in pixels",
                      "type": "integer"
                    },
                    "width": {
                      "description": "Frame width in pixels",
                      "type": "integer"
                    }
                  },
                  "required": [
                    "width",
                    "height"
                  ],
                  "type": "object"
                },
                "videoFrameRate": {
                  "description": "Video frame rate in fps. Must be one of: 23.976, 24, 25, 29.97, 30, 48, 50, 59.94, 60.",
                  "type": "number"
                }
              },
              "type": "object"
            },
            "name": {
              "description": "Project item name (defaults to the type's standard display name)",
              "type": "string"
            },
            "type": {
              "description": "Synthetic media type to create",
              "enum": [
                "adjustmentLayer",
                "barsAndTone",
                "blackVideo",
                "colorMatte",
                "transparentVideo",
                "countingLeader"
              ],
              "type": "string"
            }
          },
          "required": [
            "type"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "targetBinId": {
        "description": "Destination bin id (defaults to project root)",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "items"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "Created synthetic media, one row per item",
        "items": {
          "properties": {
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "errorCode": {
              "description": "Stable machine-readable error code when status is error",
              "type": "string"
            },
            "itemId": {
              "description": "Created project item id (present on success)",
              "type": "string"
            },
            "name": {
              "description": "Created project item name (present on success)",
              "type": "string"
            },
            "parentId": {
              "description": "Id of the containing bin (absent for root-level items)",
              "type": "string"
            },
            "status": {
              "description": "Per-item outcome",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            },
            "type": {
              "description": "Requested synthetic media type",
              "type": "string"
            }
          },
          "required": [
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items processed successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "create",
      "organize",
      "clip",
      "media",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### createTranscript

**Create Transcript**

> **In plain English:** Starts a background speech-to-text transcription for a clip in the Project panel. You can set the language, speaker separation (diarization), and audio channel, or leave them to the app's preferences. It fails if the clip already has a completed or in-progress transcript; use getTranscript to check progress and get the results. This starts a background job (not read-only).
>
> **Key inputs:** Project ID; clip project item ID; optional language, speaker-separation mode, and audio channel index.

**Official description:** Queues a background speech-to-text transcription job for a clip project item. The clip must not already have a completed or in-progress transcript. All settings (language, diarization, channelIndex) are optional - when omitted the application-wide transcription preferences are used. Use [`getTranscript`](#gettranscript) to check transcript status and retrieve results once complete.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `create`, `speaker`, `transcript`, `captions`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `channelIndex` | `integer` |  | Audio channel index to transcribe. Defaults to application preference when omitted. |
| `diarization` | `"none"` \| `"speaker"` \| `"speakerChange"` \| `"channel"` |  | Speaker diarization mode. Defaults to application preference when omitted. |
| `itemId` | `string` | yes | Project item id of the clip to transcribe |
| `language` | `string` |  | ISO 639/3166 language code (e.g. 'en-us'). Defaults to application preference when omitted. |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `message` | `string` | yes | Human-readable description of the result |
| `progressTrackingId` | `string` |  | Progress tracking ID for the queued transcription job |
| `status` | `string` | yes | Result status: 'Pending' when job was queued successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "createTranscript",
  "title": "Create Transcript",
  "description": "Queues a background speech-to-text transcription job for a clip project item. The clip must not already have a completed or in-progress transcript. All settings (language, diarization, channelIndex) are optional - when omitted the application-wide transcription preferences are used. Use getTranscript to check transcript status and retrieve results once complete.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "channelIndex": {
        "description": "Audio channel index to transcribe. Defaults to application preference when omitted.",
        "type": "integer"
      },
      "diarization": {
        "description": "Speaker diarization mode. Defaults to application preference when omitted.",
        "enum": [
          "none",
          "speaker",
          "speakerChange",
          "channel"
        ],
        "type": "string"
      },
      "itemId": {
        "description": "Project item id of the clip to transcribe",
        "type": "string"
      },
      "language": {
        "description": "ISO 639/3166 language code (e.g. 'en-us'). Defaults to application preference when omitted.",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "itemId"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "message": {
        "description": "Human-readable description of the result",
        "type": "string"
      },
      "progressTrackingId": {
        "description": "Progress tracking ID for the queued transcription job",
        "type": "string"
      },
      "status": {
        "description": "Result status: 'Pending' when job was queued successfully",
        "type": "string"
      }
    },
    "required": [
      "status",
      "message"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "create",
      "speaker",
      "transcript",
      "captions",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### deleteProjectItems

**Delete Project Items**

> **In plain English:** Deletes items from the Project panel. Source media files on disk are not deleted. Items still used in a sequence are skipped and returned in a list with the sequences that use them; to delete those, first remove their clips from the sequences. Destructive (not read-only): it removes project items.
>
> **Key inputs:** Project ID; list of project item IDs to delete.

**Official description:** Deletes project-panel items; source media files on disk are NOT deleted. Partial: deletable items are removed, items used in a sequence are skipped (deleting them would strip those clips from the sequence) and returned in 'inUseItems' with their referencing sequences. To delete an in-use item, first remove its clips from those sequences (e.g. via [`deleteTrackItems`](#deletetrackitems)).

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `media`, `bin`, `project`, `delete`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `itemIds` | `array<string>` | yes | Project item ids to delete |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items not deleted (not found or in use) |
| `results` | `array<object>` | yes | Per-item deletion results, one row per requested id |
| `results[].error` | `string` |  | Why the item was not deleted (not found, or in use) |
| `results[].itemId` | `string` | yes | Requested item id |
| `results[].name` | `string` |  | Item name (present for in-use items) |
| `results[].referencingSequences` | `array<object>` |  | Sequences that use this item (present for in-use items) |
| `results[].referencingSequences[].name` | `string` | yes | Referencing sequence name |
| `results[].referencingSequences[].sequenceId` | `string` | yes | Referencing sequence id |
| `results[].status` | `"ok"` \| `"error"` | yes | Per-item outcome: ok = deleted; error = not found or left in place |
| `successCount` | `integer` | yes | Number of items deleted |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "deleteProjectItems",
  "title": "Delete Project Items",
  "description": "Deletes project-panel items; source media files on disk are NOT deleted. Partial: deletable items are removed, items used in a sequence are skipped (deleting them would strip those clips from the sequence) and returned in 'inUseItems' with their referencing sequences. To delete an in-use item, first remove its clips from those sequences (e.g. via deleteTrackItems).",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "itemIds": {
        "description": "Project item ids to delete",
        "items": {
          "type": "string"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "itemIds"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items not deleted (not found or in use)",
        "type": "integer"
      },
      "results": {
        "description": "Per-item deletion results, one row per requested id",
        "items": {
          "properties": {
            "error": {
              "description": "Why the item was not deleted (not found, or in use)",
              "type": "string"
            },
            "itemId": {
              "description": "Requested item id",
              "type": "string"
            },
            "name": {
              "description": "Item name (present for in-use items)",
              "type": "string"
            },
            "referencingSequences": {
              "description": "Sequences that use this item (present for in-use items)",
              "items": {
                "properties": {
                  "name": {
                    "description": "Referencing sequence name",
                    "type": "string"
                  },
                  "sequenceId": {
                    "description": "Referencing sequence id",
                    "type": "string"
                  }
                },
                "required": [
                  "sequenceId",
                  "name"
                ],
                "type": "object"
              },
              "type": "array"
            },
            "status": {
              "description": "Per-item outcome: ok = deleted; error = not found or left in place",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            }
          },
          "required": [
            "itemId",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items deleted",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "media",
      "bin",
      "project",
      "delete",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### deleteTrackItems

**Delete Track Items**

> **In plain English:** Removes clips from the timeline, either ripple-deleting (closing the gap) or lifting (leaving a gap). By default, linked audio and video partners are deleted together, and all deletions undo as one step. Destructive (not read-only): it removes clips from the sequence, not files from disk.
>
> **Key inputs:** Project ID; sequence ID; list of clip node IDs; ripple on or off; whether to delete linked partners.

**Official description:** Delete one or more clip track items from the timeline. All deletes execute as a single undoable action. Use [`getSequenceStructure`](#getsequencestructure) to obtain nodeId values. ripple (default false): true = ripple delete (close gap), false = lift (leave gap). deleteLinked (default true) deletes A/V-linked siblings together.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `lift`, `ripple`, `track`, `delete`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `items` | `array<object>` | yes | Array of delete descriptors |
| `items[].deleteLinked` | `boolean` |  | Delete A/V-linked siblings together (default true) |
| `items[].nodeId` | `integer` | yes | Track item nodeId from [`getSequenceStructure`](#getsequencestructure) |
| `ripple` | `boolean` |  | true = ripple delete (close gap); false = lift (leave gap). Default false |
| `sequenceId` | `string` | yes | Project item id of the sequence |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items that failed to delete |
| `results` | `array<object>` |  | One result per input item in input order; omitted when successCount is 0 |
| `results[].error` | `string` |  | Error message if status is 'error' |
| `results[].nodeId` | `integer` |  | Echo of input nodeId |
| `results[].status` | `string` |  | 'ok' or 'error' |
| `successCount` | `integer` | yes | Number of items successfully deleted |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "deleteTrackItems",
  "title": "Delete Track Items",
  "description": "Delete one or more clip track items from the timeline. All deletes execute as a single undoable action. Use getSequenceStructure to obtain nodeId values. ripple (default false): true = ripple delete (close gap), false = lift (leave gap). deleteLinked (default true) deletes A/V-linked siblings together.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "items": {
        "description": "Array of delete descriptors",
        "items": {
          "properties": {
            "deleteLinked": {
              "description": "Delete A/V-linked siblings together (default true)",
              "type": "boolean"
            },
            "nodeId": {
              "description": "Track item nodeId from getSequenceStructure",
              "type": "integer"
            }
          },
          "required": [
            "nodeId"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "ripple": {
        "description": "true = ripple delete (close gap); false = lift (leave gap). Default false",
        "type": "boolean"
      },
      "sequenceId": {
        "description": "Project item id of the sequence",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "items"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed to delete",
        "type": "integer"
      },
      "results": {
        "description": "One result per input item in input order; omitted when successCount is 0",
        "items": {
          "properties": {
            "error": {
              "description": "Error message if status is 'error'",
              "type": "string"
            },
            "nodeId": {
              "description": "Echo of input nodeId",
              "type": "integer"
            },
            "status": {
              "description": "'ok' or 'error'",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items successfully deleted",
        "type": "integer"
      }
    },
    "required": [
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "lift",
      "ripple",
      "track",
      "delete",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### deleteTracks

**Delete Tracks**

> **In plain English:** Deletes one or more tracks from a sequence, identified by track type and position, as a single undoable step. The last video or audio track cannot be deleted. Destructive (not read-only): it removes the tracks from the sequence.
>
> **Key inputs:** Project ID; sequence ID; list of track descriptors (track type and index).

**Official description:** Deletes one or more tracks from a sequence in a single atomic undoable action. Tracks are identified by trackType ('video', 'audio', 'audioSubmix', or 'data') and trackIndex (0-based index within the track type group, from [`getSequenceStructure`](#getsequencestructure)). The last video or audio clip track cannot be deleted.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `track`, `sequence`, `delete`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `sequenceId` | `string` | yes | Project item id of the target sequence |
| `tracks` | `array<object>` | yes | Array of track descriptors to delete |
| `tracks[].trackIndex` | `integer` | yes | 0-based index of the track within its track type group |
| `tracks[].trackType` | `"video"` \| `"audio"` \| `"audioSubmix"` \| `"data"` | yes | Type of the track to delete |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of tracks that failed to delete |
| `results` | `array<object>` |  | One result per input track in input order |
| `results[].error` | `string` |  | Error message if status is 'error' |
| `results[].status` | `string` |  | 'ok' or 'error' |
| `results[].trackIndex` | `integer` |  | Echo of input trackIndex |
| `results[].trackType` | `string` |  | Echo of input trackType |
| `successCount` | `integer` | yes | Number of tracks successfully deleted |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "deleteTracks",
  "title": "Delete Tracks",
  "description": "Deletes one or more tracks from a sequence in a single atomic undoable action. Tracks are identified by trackType ('video', 'audio', 'audioSubmix', or 'data') and trackIndex (0-based index within the track type group, from getSequenceStructure). The last video or audio clip track cannot be deleted.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "sequenceId": {
        "description": "Project item id of the target sequence",
        "type": "string"
      },
      "tracks": {
        "description": "Array of track descriptors to delete",
        "items": {
          "properties": {
            "trackIndex": {
              "description": "0-based index of the track within its track type group",
              "type": "integer"
            },
            "trackType": {
              "description": "Type of the track to delete",
              "enum": [
                "video",
                "audio",
                "audioSubmix",
                "data"
              ],
              "type": "string"
            }
          },
          "required": [
            "trackType",
            "trackIndex"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "tracks"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of tracks that failed to delete",
        "type": "integer"
      },
      "results": {
        "description": "One result per input track in input order",
        "items": {
          "properties": {
            "error": {
              "description": "Error message if status is 'error'",
              "type": "string"
            },
            "status": {
              "description": "'ok' or 'error'",
              "type": "string"
            },
            "trackIndex": {
              "description": "Echo of input trackIndex",
              "type": "integer"
            },
            "trackType": {
              "description": "Echo of input trackType",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of tracks successfully deleted",
        "type": "integer"
      }
    },
    "required": [
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "track",
      "sequence",
      "delete",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### editColorEffect

**Edit Color Effect**

> **In plain English:** Changes the color grade on video clips or whole sequences. It can attach the default color grade to a target, add color adjustment or style modules inside an existing grade, or set static values for a grade's parameters. Each change in a call is grouped into one undo step. This tool can change or remove the existing color work, so use it when you intend to alter a grade.
>
> **Key inputs:** agentProjectId; requests (each with a target clip or sequence, an op of add or changeparam, a componentPath, and the children or params to write).

**Official description:** Mutates the NCX color graph; write counterpart of [`getColorEffect`](#getcoloreffect). Color effects apply to VIDEO clips only. Each `requests` entry is { target, op, ... }: target is a clip (type "clip", sequenceId + nodeId) or sequence (type "sequence", sequenceId). op "add": with no componentPath attaches the default root compound at the target, idempotently; with componentPath + children[] inserts child compounds and/or style modules into the compound at that path. op "changeparam": with componentPath + params[] writes static parameter values on the effect at that path.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `add`, `premiere`, `clip`, `effect`, `delete`, `color`, `sequence`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `requests` | `array<object>` | yes | Batch of edit requests, executed as one shared undo step across the whole call. Independent error in `results` per request on failure. |
| `requests[].additionalClips` | `array<object>` |  | "group": other clips to group with `target` (required, non-empty). Each a video clip in `target`'s sequence. Already in this group -> no-op (alreadyInGroup); in other groups -> still joins (a clip can belong to several). "ungroup": optional clips to detach; non-members are no-ops (notInGroup). |
| `requests[].additionalClips[].nodeId` | `integer` | yes | Video track-item nodeId from [`getSequenceStructure`](#getsequencestructure) |
| `requests[].additionalClips[].sequenceId` | `string` | yes | Sequence id (same sequence as target) |
| `requests[].additionalClips[].type` | `"clip"` | yes | Must be "clip" |
| `requests[].children` | `array<object>` |  | "add" only: children to append into the compound at componentPath (required with componentPath). |
| `requests[].children[].children` | `array<object>` |  | Style modules to add inside a Style child, each by name. These are leaves -- nothing can be added inside a module. |
| `requests[].children[].children[].module` | `string` |  | Style module to add inside a Style, given as its matchName (from [`getColorStyles`](#getcolorstyles)). |
| `requests[].children[].compoundType` | `"colorAdjust"` \| `"colorStyle"` |  | Compound operation to add into the bucket (mutually exclusive with filterMatchName). "colorAdjust" = Adjust (tone/color sliders); "colorStyle" = Style holding style modules in `children`. A LUT is a filterMatchName, not a compoundType, and goes directly in the bucket -- never inside a Style. |
| `requests[].children[].filterMatchName` | `string` |  | Filter matchName to add into a bucket, one of: AE.ADBE LUT Transform (mutually exclusive with compoundType) |
| `requests[].children[].name` | `string` |  | Panel display name. Required for an Adjust/Style/LUT operation; omit for style modules inside a Style. Give a short label from the user's request (spaces allowed), e.g. "Warm look". |
| `requests[].color` | `object` |  | hueZoneCreate only: the new zone's color; its hue becomes the zone's identity. Must be saturated -- a near-grey (r, g, b roughly equal) has no hue and is rejected. |
| `requests[].color.b` | `number` | yes | Blue 0-1 |
| `requests[].color.g` | `number` | yes | Green 0-1 |
| `requests[].color.r` | `number` | yes | Red 0-1 |
| `requests[].componentPath` | `array<integer>` |  | Ids from the target's root chain (from [`getColorEffect`](#getcoloreffect); wrap a top-level componentId as [componentId]). For "add": the parent compound to insert children into (omit to attach the default root compound). For "changeparam"/"zone": the effect whose params/zones to edit (required). For "group": the effectsGroup node to join (exclusive with groupName). For "ungroup": target's effectsGroup node (required). For "remove": component to remove (omit to remove the whole color effect). |
| `requests[].direction` | `"shadow"` \| `"highlight"` |  | exposureZoneCreate only: which side of midtones to grow zones from; creates fill outward from that direction's default zone. |
| `requests[].groupName` | `string` |  | "group" create: name for a new group holding `target` + `additionalClips`. Exclusive with componentPath (join). Requires `operation` (the seed grade). |
| `requests[].hue` | `number` |  | hueZoneRemove only: hue of the zone to remove (from [`getColorEffect`](#getcoloreffect)'s hueZones, degrees 0-360). |
| `requests[].op` | `"add"` \| `"changeparam"` \| `"group"` \| `"ungroup"` \| `"zone"` \| `"remove"` | yes | Edit operation. "add": attach a default color compound at the target (no componentPath), or insert children into the compound at componentPath. "changeparam": write static parameter values on the effect at componentPath (requires componentPath + params). "group": bind `target` + `additionalClips` into one color Effects Group (shared grade fanned out to all members); give `groupName` + `operation` to create (one seed grade) or `componentPath` to join. "ungroup": detach target and optional additionalClips at componentPath. "zone": create, remove, or reanalyze zones on a Color Shift or Color And Contrast effect at componentPath (requires componentPath + zoneAction). "remove": no componentPath removes the whole color effect; componentPath removes one bucket operation or style module. |
| `requests[].operation` | `object` |  | "group" create only: the seed operation (an Adjust, Style, or LUT in default state) the new group starts with. Required with groupName; omit when joining via componentPath; ignored when ungrouping. |
| `requests[].operation.compoundType` | `"colorAdjust"` \| `"colorStyle"` |  | Seed compound operation (mutually exclusive with filterMatchName). "colorAdjust" = default Adjust; "colorStyle" = default empty Style. |
| `requests[].operation.filterMatchName` | `string` |  | Filter matchName to add into a bucket, one of: AE.ADBE LUT Transform (mutually exclusive with compoundType) |
| `requests[].operation.name` | `string` | yes | Panel display name for the seed (spaces allowed), e.g. "Base grade". |
| `requests[].params` | `array<object>` |  | "changeparam" only: parameter values to set on the effect at componentPath (required). Value shape depends on the parameter (number/bool, {x,y}, {r,g,b,a}). |
| `requests[].params[].paramIndex` | `integer` | yes | Zero-based param index from [`getColorEffect`](#getcoloreffect) |
| `requests[].params[].value` | `number \| boolean \| object` | yes | One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType "object"); its keys depend on the specific parameter and are shown by that param's value in [`getEffectParams`](#geteffectparams) (e.g. {x, y} point, {r, g, b, a} color) |
| `requests[].target` | `object` | yes |  |
| `requests[].target.nodeId` | `integer` |  | Video track-item nodeId from [`getSequenceStructure`](#getsequencestructure) (required when type is "clip"); must be a video clip track item |
| `requests[].target.sequenceId` | `string` | yes | Sequence id |
| `requests[].target.type` | `"clip"` \| `"sequence"` | yes | "clip" (sequenceId + nodeId) or "sequence" (sequenceId) |
| `requests[].zone` | `"Highlights"` \| `"Lighter"` \| `"Lightest"` \| `"Shadows"` \| `"Darker"` \| `"Darkest"` |  | exposureZoneRemove only: which existing zone to remove (from [`getColorEffect`](#getcoloreffect)'s exposureZones). |
| `requests[].zoneAction` | `"hueZoneCreate"` \| `"hueZoneRemove"` \| `"exposureZoneCreate"` \| `"exposureZoneRemove"` \| `"reanalyze"` |  | "zone" only: hueZone* on a Color Shift effect (create takes color, remove takes hue); exposureZone* on a Color And Contrast effect inside an Adjust (create takes a direction, remove takes a zone); reanalyze recomputes zones from the current frame, per effect -- a Color Shift re-extracts hues, a Color And Contrast re-analyses exposure zones. |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `results` | `array<object>` | yes | One result per request, in the same order |
| `results[].added` | `array<object>` |  | Per-child results for a child-insert request |
| `results[].added[].children` | `array<object>` |  | A Style child's added style modules (leaves) |
| `results[].added[].children[].componentId` | `integer` |  | Component id of the added child; present on success |
| `results[].added[].children[].error` | `string` |  | Error message if this child was rejected |
| `results[].added[].children[].module` | `string` |  | Echoed module name, if this child is a style module |
| `results[].added[].componentId` | `integer` |  | Component id of the added child; present on success |
| `results[].added[].compoundType` | `string` |  | Echoed compoundType, if this child is a compound |
| `results[].added[].error` | `string` |  | Error message if this child was rejected |
| `results[].added[].filterMatchName` | `string` |  | Echoed filterMatchName, if this child is a filter |
| `results[].added[].name` | `string` |  | Echoed applied operation name, if one was set |
| `results[].alreadyAttached` | `boolean` |  | add only: true when the root compound already existed; no new action was executed for it |
| `results[].componentId` | `integer` |  | Component id addressed by this request: the root compound on a root add/remove, the effect at componentPath on a changeparam, or the removed component. Present on success. |
| `results[].componentPath` | `array<integer>` |  | Echoed componentPath (child inserts and changeparam) |
| `results[].error` | `string` |  | Error message if this request failed |
| `results[].group` | `object` |  |  |
| `results[].group.componentPath` | `array<integer>` |  | componentPath of the group's effectsGroup node; the handle to grade the whole group via "add"/"changeparam" |
| `results[].group.created` | `boolean` | yes | Whether a new group was created |
| `results[].group.groupName` | `string` | yes | The group's display name |
| `results[].group.members` | `array<object>` | yes | Results per additionalClips entry, in request order |
| `results[].group.members[].alreadyInGroup` | `boolean` |  | True if the clip was already a group member |
| `results[].group.members[].error` | `string` |  | Error message if this child was rejected |
| `results[].group.members[].nodeId` | `integer` |  | Requested entry nodeId |
| `results[].group.members[].notInGroup` | `boolean` |  | Ungroup: clip was not a member; no-op |
| `results[].group.members[].sequenceId` | `string` |  | Requested entry sequenceId |
| `results[].group.members[].type` | `string` |  | Requested entry type |
| `results[].group.operation` | `object` |  | The seed operation a created group was given (create only) |
| `results[].group.operation.children` | `array<object>` |  | A Style child's added style modules (leaves) |
| `results[].group.operation.children[].componentId` | `integer` |  | Component id of the added child; present on success |
| `results[].group.operation.children[].error` | `string` |  | Error message if this child was rejected |
| `results[].group.operation.children[].module` | `string` |  | Echoed module name, if this child is a style module |
| `results[].group.operation.componentId` | `integer` |  | Component id of the added child; present on success |
| `results[].group.operation.compoundType` | `string` |  | Echoed compoundType, if this child is a compound |
| `results[].group.operation.error` | `string` |  | Error message if this child was rejected |
| `results[].group.operation.filterMatchName` | `string` |  | Echoed filterMatchName, if this child is a filter |
| `results[].group.operation.name` | `string` |  | Echoed applied operation name, if one was set |
| `results[].group.removed` | `boolean` |  | True for a successful ungroup request |
| `results[].hue` | `number` |  | hueZoneCreate: the resulting zone's hue (may differ from the requested color's hue if it matched an existing zone). |
| `results[].nodeId` | `integer` |  | Echoed nodeId (clip target) |
| `results[].notAttached` | `boolean` |  | remove only: true when no color effect was attached to remove |
| `results[].op` | `string` |  | Echoed op |
| `results[].sequenceId` | `string` |  | Echoed sequenceId |
| `results[].type` | `string` |  | Echoed target type |
| `results[].zone` | `string` |  | exposureZoneCreate: the zone kind created. |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "editColorEffect",
  "title": "Edit Color Effect",
  "description": "Mutates the NCX color graph; write counterpart of getColorEffect. Color effects apply to VIDEO clips only. Each `requests` entry is { target, op, ... }: target is a clip (type \"clip\", sequenceId + nodeId) or sequence (type \"sequence\", sequenceId). op \"add\": with no componentPath attaches the default root compound at the target, idempotently; with componentPath + children[] inserts child compounds and/or style modules into the compound at that path. op \"changeparam\": with componentPath + params[] writes static parameter values on the effect at that path.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "requests": {
        "description": "Batch of edit requests, executed as one shared undo step across the whole call. Independent error in `results` per request on failure.",
        "items": {
          "properties": {
            "additionalClips": {
              "description": "\"group\": other clips to group with `target` (required, non-empty). Each a video clip in `target`'s sequence. Already in this group -> no-op (alreadyInGroup); in other groups -> still joins (a clip can belong to several). \"ungroup\": optional clips to detach; non-members are no-ops (notInGroup).",
              "items": {
                "properties": {
                  "nodeId": {
                    "description": "Video track-item nodeId from getSequenceStructure",
                    "type": "integer"
                  },
                  "sequenceId": {
                    "description": "Sequence id (same sequence as target)",
                    "type": "string"
                  },
                  "type": {
                    "description": "Must be \"clip\"",
                    "enum": [
                      "clip"
                    ],
                    "type": "string"
                  }
                },
                "required": [
                  "type",
                  "sequenceId",
                  "nodeId"
                ],
                "type": "object"
              },
              "type": "array"
            },
            "children": {
              "description": "\"add\" only: children to append into the compound at componentPath (required with componentPath).",
              "items": {
                "properties": {
                  "children": {
                    "description": "Style modules to add inside a Style child, each by name. These are leaves -- nothing can be added inside a module.",
                    "items": {
                      "properties": {
                        "module": {
                          "description": "Style module to add inside a Style, given as its matchName (from getColorStyles).",
                          "type": "string"
                        }
                      },
                      "type": "object"
                    },
                    "type": "array"
                  },
                  "compoundType": {
                    "description": "Compound operation to add into the bucket (mutually exclusive with filterMatchName). \"colorAdjust\" = Adjust (tone/color sliders); \"colorStyle\" = Style holding style modules in `children`. A LUT is a filterMatchName, not a compoundType, and goes directly in the bucket -- never inside a Style.",
                    "enum": [
                      "colorAdjust",
                      "colorStyle"
                    ],
                    "type": "string"
                  },
                  "filterMatchName": {
                    "description": "Filter matchName to add into a bucket, one of: AE.ADBE LUT Transform (mutually exclusive with compoundType)",
                    "type": "string"
                  },
                  "name": {
                    "description": "Panel display name. Required for an Adjust/Style/LUT operation; omit for style modules inside a Style. Give a short label from the user's request (spaces allowed), e.g. \"Warm look\".",
                    "type": "string"
                  }
                },
                "type": "object"
              },
              "type": "array"
            },
            "color": {
              "description": "hueZoneCreate only: the new zone's color; its hue becomes the zone's identity. Must be saturated -- a near-grey (r, g, b roughly equal) has no hue and is rejected.",
              "properties": {
                "b": {
                  "description": "Blue 0-1",
                  "type": "number"
                },
                "g": {
                  "description": "Green 0-1",
                  "type": "number"
                },
                "r": {
                  "description": "Red 0-1",
                  "type": "number"
                }
              },
              "required": [
                "r",
                "g",
                "b"
              ],
              "type": "object"
            },
            "componentPath": {
              "description": "Ids from the target's root chain (from getColorEffect; wrap a top-level componentId as [componentId]). For \"add\": the parent compound to insert children into (omit to attach the default root compound). For \"changeparam\"/\"zone\": the effect whose params/zones to edit (required). For \"group\": the effectsGroup node to join (exclusive with groupName). For \"ungroup\": target's effectsGroup node (required). For \"remove\": component to remove (omit to remove the whole color effect).",
              "items": {
                "description": "Component id step",
                "type": "integer"
              },
              "type": "array"
            },
            "direction": {
              "description": "exposureZoneCreate only: which side of midtones to grow zones from; creates fill outward from that direction's default zone.",
              "enum": [
                "shadow",
                "highlight"
              ],
              "type": "string"
            },
            "groupName": {
              "description": "\"group\" create: name for a new group holding `target` + `additionalClips`. Exclusive with componentPath (join). Requires `operation` (the seed grade).",
              "type": "string"
            },
            "hue": {
              "description": "hueZoneRemove only: hue of the zone to remove (from getColorEffect's hueZones, degrees 0-360).",
              "type": "number"
            },
            "op": {
              "description": "Edit operation. \"add\": attach a default color compound at the target (no componentPath), or insert children into the compound at componentPath. \"changeparam\": write static parameter values on the effect at componentPath (requires componentPath + params). \"group\": bind `target` + `additionalClips` into one color Effects Group (shared grade fanned out to all members); give `groupName` + `operation` to create (one seed grade) or `componentPath` to join. \"ungroup\": detach target and optional additionalClips at componentPath. \"zone\": create, remove, or reanalyze zones on a Color Shift or Color And Contrast effect at componentPath (requires componentPath + zoneAction). \"remove\": no componentPath removes the whole color effect; componentPath removes one bucket operation or style module.",
              "enum": [
                "add",
                "changeparam",
                "group",
                "ungroup",
                "zone",
                "remove"
              ],
              "type": "string"
            },
            "operation": {
              "description": "\"group\" create only: the seed operation (an Adjust, Style, or LUT in default state) the new group starts with. Required with groupName; omit when joining via componentPath; ignored when ungrouping.",
              "properties": {
                "compoundType": {
                  "description": "Seed compound operation (mutually exclusive with filterMatchName). \"colorAdjust\" = default Adjust; \"colorStyle\" = default empty Style.",
                  "enum": [
                    "colorAdjust",
                    "colorStyle"
                  ],
                  "type": "string"
                },
                "filterMatchName": {
                  "description": "Filter matchName to add into a bucket, one of: AE.ADBE LUT Transform (mutually exclusive with compoundType)",
                  "type": "string"
                },
                "name": {
                  "description": "Panel display name for the seed (spaces allowed), e.g. \"Base grade\".",
                  "type": "string"
                }
              },
              "required": [
                "name"
              ],
              "type": "object"
            },
            "params": {
              "description": "\"changeparam\" only: parameter values to set on the effect at componentPath (required). Value shape depends on the parameter (number/bool, {x,y}, {r,g,b,a}).",
              "items": {
                "properties": {
                  "paramIndex": {
                    "description": "Zero-based param index from getColorEffect",
                    "type": "integer"
                  },
                  "value": {
                    "description": "One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType \"object\"); its keys depend on the specific parameter and are shown by that param's value in getEffectParams (e.g. {x, y} point, {r, g, b, a} color)",
                    "type": [
                      "number",
                      "boolean",
                      "object"
                    ]
                  }
                },
                "required": [
                  "paramIndex",
                  "value"
                ],
                "type": "object"
              },
              "type": "array"
            },
            "target": {
              "properties": {
                "nodeId": {
                  "description": "Video track-item nodeId from getSequenceStructure (required when type is \"clip\"); must be a video clip track item",
                  "type": "integer"
                },
                "sequenceId": {
                  "description": "Sequence id",
                  "type": "string"
                },
                "type": {
                  "description": "\"clip\" (sequenceId + nodeId) or \"sequence\" (sequenceId)",
                  "enum": [
                    "clip",
                    "sequence"
                  ],
                  "type": "string"
                }
              },
              "required": [
                "type",
                "sequenceId"
              ],
              "type": "object"
            },
            "zone": {
              "description": "exposureZoneRemove only: which existing zone to remove (from getColorEffect's exposureZones).",
              "enum": [
                "Highlights",
                "Lighter",
                "Lightest",
                "Shadows",
                "Darker",
                "Darkest"
              ],
              "type": "string"
            },
            "zoneAction": {
              "description": "\"zone\" only: hueZone* on a Color Shift effect (create takes color, remove takes hue); exposureZone* on a Color And Contrast effect inside an Adjust (create takes a direction, remove takes a zone); reanalyze recomputes zones from the current frame, per effect -- a Color Shift re-extracts hues, a Color And Contrast re-analyses exposure zones.",
              "enum": [
                "hueZoneCreate",
                "hueZoneRemove",
                "exposureZoneCreate",
                "exposureZoneRemove",
                "reanalyze"
              ],
              "type": "string"
            }
          },
          "required": [
            "target",
            "op"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "requests"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "results": {
        "description": "One result per request, in the same order",
        "items": {
          "properties": {
            "added": {
              "description": "Per-child results for a child-insert request",
              "items": {
                "properties": {
                  "children": {
                    "description": "A Style child's added style modules (leaves)",
                    "items": {
                      "properties": {
                        "componentId": {
                          "description": "Component id of the added child; present on success",
                          "type": "integer"
                        },
                        "error": {
                          "description": "Error message if this child was rejected",
                          "type": "string"
                        },
                        "module": {
                          "description": "Echoed module name, if this child is a style module",
                          "type": "string"
                        }
                      },
                      "type": "object"
                    },
                    "type": "array"
                  },
                  "componentId": {
                    "description": "Component id of the added child; present on success",
                    "type": "integer"
                  },
                  "compoundType": {
                    "description": "Echoed compoundType, if this child is a compound",
                    "type": "string"
                  },
                  "error": {
                    "description": "Error message if this child was rejected",
                    "type": "string"
                  },
                  "filterMatchName": {
                    "description": "Echoed filterMatchName, if this child is a filter",
                    "type": "string"
                  },
                  "name": {
                    "description": "Echoed applied operation name, if one was set",
                    "type": "string"
                  }
                },
                "type": "object"
              },
              "type": "array"
            },
            "alreadyAttached": {
              "description": "add only: true when the root compound already existed; no new action was executed for it",
              "type": "boolean"
            },
            "componentId": {
              "description": "Component id addressed by this request: the root compound on a root add/remove, the effect at componentPath on a changeparam, or the removed component. Present on success.",
              "type": "integer"
            },
            "componentPath": {
              "description": "Echoed componentPath (child inserts and changeparam)",
              "items": {
                "description": "Component id step",
                "type": "integer"
              },
              "type": "array"
            },
            "error": {
              "description": "Error message if this request failed",
              "type": "string"
            },
            "group": {
              "properties": {
                "componentPath": {
                  "description": "componentPath of the group's effectsGroup node; the handle to grade the whole group via \"add\"/\"changeparam\"",
                  "items": {
                    "description": "Component id step",
                    "type": "integer"
                  },
                  "type": "array"
                },
                "created": {
                  "description": "Whether a new group was created",
                  "type": "boolean"
                },
                "groupName": {
                  "description": "The group's display name",
                  "type": "string"
                },
                "members": {
                  "description": "Results per additionalClips entry, in request order",
                  "items": {
                    "properties": {
                      "alreadyInGroup": {
                        "description": "True if the clip was already a group member",
                        "type": "boolean"
                      },
                      "error": {
                        "description": "Error message if this child was rejected",
                        "type": "string"
                      },
                      "nodeId": {
                        "description": "Requested entry nodeId",
                        "type": "integer"
                      },
                      "notInGroup": {
                        "description": "Ungroup: clip was not a member; no-op",
                        "type": "boolean"
                      },
                      "sequenceId": {
                        "description": "Requested entry sequenceId",
                        "type": "string"
                      },
                      "type": {
                        "description": "Requested entry type",
                        "type": "string"
                      }
                    },
                    "type": "object"
                  },
                  "type": "array"
                },
                "operation": {
                  "description": "The seed operation a created group was given (create only)",
                  "properties": {
                    "children": {
                      "description": "A Style child's added style modules (leaves)",
                      "items": {
                        "properties": {
                          "componentId": {
                            "description": "Component id of the added child; present on success",
                            "type": "integer"
                          },
                          "error": {
                            "description": "Error message if this child was rejected",
                            "type": "string"
                          },
                          "module": {
                            "description": "Echoed module name, if this child is a style module",
                            "type": "string"
                          }
                        },
                        "type": "object"
                      },
                      "type": "array"
                    },
                    "componentId": {
                      "description": "Component id of the added child; present on success",
                      "type": "integer"
                    },
                    "compoundType": {
                      "description": "Echoed compoundType, if this child is a compound",
                      "type": "string"
                    },
                    "error": {
                      "description": "Error message if this child was rejected",
                      "type": "string"
                    },
                    "filterMatchName": {
                      "description": "Echoed filterMatchName, if this child is a filter",
                      "type": "string"
                    },
                    "name": {
                      "description": "Echoed applied operation name, if one was set",
                      "type": "string"
                    }
                  },
                  "type": "object"
                },
                "removed": {
                  "description": "True for a successful ungroup request",
                  "type": "boolean"
                }
              },
              "required": [
                "groupName",
                "created",
                "members"
              ],
              "type": "object"
            },
            "hue": {
              "description": "hueZoneCreate: the resulting zone's hue (may differ from the requested color's hue if it matched an existing zone).",
              "type": "number"
            },
            "nodeId": {
              "description": "Echoed nodeId (clip target)",
              "type": "integer"
            },
            "notAttached": {
              "description": "remove only: true when no color effect was attached to remove",
              "type": "boolean"
            },
            "op": {
              "description": "Echoed op",
              "type": "string"
            },
            "sequenceId": {
              "description": "Echoed sequenceId",
              "type": "string"
            },
            "type": {
              "description": "Echoed target type",
              "type": "string"
            },
            "zone": {
              "description": "exposureZoneCreate: the zone kind created.",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "results"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "add",
      "premiere",
      "clip",
      "effect",
      "delete",
      "color",
      "sequence"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### editMask

**Edit Mask**

> **In plain English:** Changes an existing mask on a clip: sets its parameters (such as inverting it), moves it to a different effect or opacity matte or leaves it unassigned, or deletes it. Masks are addressed the same way getMasks reports them. This tool can delete masks, so treat it as a change to the project.
>
> **Key inputs:** operation (setParams, move, or delete); componentIndex; sequenceId and nodeId of the clip; destination for moves; params or inverted for setParams.

**Official description:** Update, move, or delete a mask, addressed as [`getMasks`](#getmasks) reports it.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `effect`, `masks`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `componentIndex` | `integer` | yes | The mask's componentIndex from [`getMasks`](#getmasks)/[`createMask`](#createmask) |
| `destination` | `"effect"` \| `"opacity"` \| `"unassigned"` |  | move: effect (give destinationParentComponentId/Path), opacity (alpha matte), or unassigned (floating masks) |
| `destinationParentComponentId` | `integer` |  | destination=effect: top-level host componentId; use Path for nested hosts |
| `destinationParentComponentPath` | `array<integer>` |  | destination=effect: host id path from [`getAppliedEffects`](#getappliedeffects)/[`getMasks`](#getmasks) |
| `inverted` | `boolean` |  | setParams: invert the mask |
| `nodeId` | `integer` | yes | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure) |
| `operation` | `"setParams"` \| `"move"` \| `"delete"` | yes | setParams, move, or delete (any mask type) |
| `params` | `array<object>` |  | setParams: one entry per paramIndex |
| `params[].paramIndex` | `integer` | yes | paramIndex from [`getMasks`](#getmasks) |
| `params[].value` | `number \| boolean \| object` | yes | One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType "object"); its keys depend on the specific parameter and are shown by that param's value in [`getEffectParams`](#geteffectparams) (e.g. {x, y} point, {r, g, b, a} color) |
| `parentComponentId` | `integer` |  | Top-level host componentId; omit both parent fields for an unassigned mask |
| `parentComponentPath` | `array<integer>` |  | Host component id path from [`getMasks`](#getmasks); preferred for nested hosts |
| `sequenceId` | `string` | yes | Sequence id containing the clip |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `error` | `string` |  | Error message when status is error |
| `operation` | `"setParams"` \| `"move"` \| `"delete"` | yes | The operation performed |
| `sampledColor` | `object` |  | Color operations: the color sampled at the point |
| `sampledColor.b` | `number` | yes | 0-255 |
| `sampledColor.g` | `number` | yes | 0-255 |
| `sampledColor.r` | `number` | yes | 0-255 |
| `skipped` | `array<object>` |  | setParams / resetTracker: skipped entries |
| `skipped[].paramIndex` | `integer` |  | Skipped paramIndex |
| `skipped[].reason` | `string` | yes | Why it was skipped |
| `status` | `"ok"` \| `"error"` | yes | ok or error |
| `updated` | `array<integer>` |  | setParams: applied paramIndexes |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "editMask",
  "title": "Edit Mask",
  "description": "Update, move, or delete a mask, addressed as getMasks reports it.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "componentIndex": {
        "description": "The mask's componentIndex from getMasks/createMask",
        "type": "integer"
      },
      "destination": {
        "description": "move: effect (give destinationParentComponentId/Path), opacity (alpha matte), or unassigned (floating masks)",
        "enum": [
          "effect",
          "opacity",
          "unassigned"
        ],
        "type": "string"
      },
      "destinationParentComponentId": {
        "description": "destination=effect: top-level host componentId; use Path for nested hosts",
        "type": "integer"
      },
      "destinationParentComponentPath": {
        "description": "destination=effect: host id path from getAppliedEffects/getMasks",
        "items": {
          "description": "Component ID",
          "type": "integer"
        },
        "type": "array"
      },
      "inverted": {
        "description": "setParams: invert the mask",
        "type": "boolean"
      },
      "nodeId": {
        "description": "Track-item nodeId from getSequenceStructure",
        "type": "integer"
      },
      "operation": {
        "description": "setParams, move, or delete (any mask type)",
        "enum": [
          "setParams",
          "move",
          "delete"
        ],
        "type": "string"
      },
      "params": {
        "description": "setParams: one entry per paramIndex",
        "items": {
          "properties": {
            "paramIndex": {
              "description": "paramIndex from getMasks",
              "type": "integer"
            },
            "value": {
              "description": "One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType \"object\"); its keys depend on the specific parameter and are shown by that param's value in getEffectParams (e.g. {x, y} point, {r, g, b, a} color)",
              "type": [
                "number",
                "boolean",
                "object"
              ]
            }
          },
          "required": [
            "paramIndex",
            "value"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "parentComponentId": {
        "description": "Top-level host componentId; omit both parent fields for an unassigned mask",
        "type": "integer"
      },
      "parentComponentPath": {
        "description": "Host component id path from getMasks; preferred for nested hosts",
        "items": {
          "description": "Component id",
          "type": "integer"
        },
        "type": "array"
      },
      "sequenceId": {
        "description": "Sequence id containing the clip",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "nodeId",
      "componentIndex",
      "operation"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "error": {
        "description": "Error message when status is error",
        "type": "string"
      },
      "operation": {
        "description": "The operation performed",
        "enum": [
          "setParams",
          "move",
          "delete"
        ],
        "type": "string"
      },
      "sampledColor": {
        "description": "Color operations: the color sampled at the point",
        "properties": {
          "b": {
            "description": "0-255",
            "type": "number"
          },
          "g": {
            "description": "0-255",
            "type": "number"
          },
          "r": {
            "description": "0-255",
            "type": "number"
          }
        },
        "required": [
          "r",
          "g",
          "b"
        ],
        "type": "object"
      },
      "skipped": {
        "description": "setParams / resetTracker: skipped entries",
        "items": {
          "properties": {
            "paramIndex": {
              "description": "Skipped paramIndex",
              "type": "integer"
            },
            "reason": {
              "description": "Why it was skipped",
              "type": "string"
            }
          },
          "required": [
            "reason"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "status": {
        "description": "ok or error",
        "enum": [
          "ok",
          "error"
        ],
        "type": "string"
      },
      "updated": {
        "description": "setParams: applied paramIndexes",
        "items": {
          "description": "paramIndex",
          "type": "integer"
        },
        "type": "array"
      }
    },
    "required": [
      "status",
      "operation"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "effect",
      "masks",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### editTranscript

**Edit Transcript**

> **In plain English:** Creates or edits the transcript of a clip in the project bin (not sequences). You can replace the whole transcript, fix or delete words inside chosen time ranges (for example, removing filler words), and reassign or rename speakers. The whole edit is one undo step, and if it fails nothing is changed. This tool can delete words, so it changes the transcript.
>
> **Key inputs:** itemId of the clip; transcript (text, timing and speakers in the transcript format); ranges (optional time spans to replace); speakerMode (merge or replace).

**Official description:** Creates or edits the transcript of a clip project item (not sequences). transcript is a partial document in the Premiere Pro transcript JSON format - the same shape [`getTranscript`](#gettranscript) returns for detail='spec'. Without ranges, transcript.segments replaces the whole transcript (creating it if missing). With ranges, only words starting inside the ranges are replaced by the segments inside them; a range without segments deletes its words (e.g. remove filler words tagged 'disfluency'). A segment without words keeps the existing words between start and start+duration and only applies its speaker/language - use it to reassign who spoke without resending text. Fixing or deleting words inside a segment keeps the segment; a different speaker splits it at the range edges. Without ranges and segments only transcript.speakers is applied. Speakers are matched by id: speakerMode='merge' (default) adds/renames, 'replace' sets the complete list. Times are seconds; copy them from [`getTranscript`](#gettranscript). The edit is one undo step; errors start with a stable code (e.g. OUT_OF_RANGE, UNKNOWN_SPEAKER, SPEAKER_IN_USE) and nothing is changed.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `text`, `set`, `speaker`, `update`, `transcript`, `words`, `premiere`

**_meta:** `{"valueCategory": "Transcript / Content Analysis"}`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `itemId` | `string` | yes | Project item id of the clip whose transcript to create or edit |
| `ranges` | `array<object>` |  | Non-overlapping time spans to replace. Existing words whose start lies in a range are replaced by the input segments inside it. Omit to replace the whole transcript |
| `ranges[].endTime` | `object` | yes | Range end (exclusive) |
| `ranges[].endTime.seconds` | `number` | yes |  |
| `ranges[].startTime` | `object` | yes | Range start (inclusive) |
| `ranges[].startTime.seconds` | `number` | yes |  |
| `speakerMode` | `"merge"` \| `"replace"` |  | merge (default) = transcript.speakers adds or renames speakers by id; replace = transcript.speakers is the complete list and omitted speakers are removed |
| `transcript` | `object` | yes | Partial transcript document ([`getTranscript`](#gettranscript) detail='spec' shape). Fields left out are kept |
| `transcript.language` | `string` |  | Default language code for segments that omit language |
| `transcript.segments` | `array<object>` |  | Segments in time order. Omit for a speakers-only update |
| `transcript.segments[].duration` | `number` |  | Segment duration in seconds; only used when words is omitted |
| `transcript.segments[].language` | `string` |  | Segment language code; defaults to the document language, then to the language of the existing segment it replaces |
| `transcript.segments[].speaker` | `string` |  | Speaker id (UUID or id from [`getTranscript`](#gettranscript)); must exist in the transcript or in this request's speakers. The nil UUID means no speaker. Defaults to the speaker of the existing segment it replaces |
| `transcript.segments[].start` | `number` |  | Segment start in seconds; only used when words is omitted |
| `transcript.segments[].words` | `array<object>` |  | Replacement words in time order. Omit to keep the existing words between start and start+duration and only change speaker/language; [] deletes them |
| `transcript.segments[].words[].confidence` | `number` |  | Recognition confidence 0..1 (input default 1) |
| `transcript.segments[].words[].duration` | `number` | yes | Word duration in seconds (>= 0) |
| `transcript.segments[].words[].eos` | `boolean` |  | True if this word ends a sentence (input default false) |
| `transcript.segments[].words[].start` | `number` | yes | Word start in seconds from the beginning of the clip |
| `transcript.segments[].words[].tags` | `array<string>` |  | Word tags; 'disfluency' marks filler words, 'profanity' marks profane words. Omitted in output when empty (input default []) |
| `transcript.segments[].words[].text` | `string` | yes | Word text, including attached punctuation |
| `transcript.segments[].words[].type` | `"word"` \| `"punctuation"` |  | Entry type (input default 'word') |
| `transcript.speakers` | `array<object>` |  | Speakers to add or rename (matched by id); see speakerMode |
| `transcript.speakers[].id` | `string` | yes | Speaker UUID (8-4-4-4-12) |
| `transcript.speakers[].name` | `string` |  | Speaker display name (non-empty). Omit to keep the current name; a new speaker without a name stays unnamed |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `created` | `boolean` | yes | True if the clip had no transcript before this call |
| `segmentCount` | `integer` | yes | Segments in the transcript after the edit |
| `speakerCount` | `integer` | yes | Speakers in the transcript after the edit |
| `wordCount` | `integer` | yes | Words and punctuation entries in the transcript after the edit |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "editTranscript",
  "title": "Edit Transcript",
  "description": "Creates or edits the transcript of a clip project item (not sequences). transcript is a partial document in the Premiere Pro transcript JSON format - the same shape getTranscript returns for detail='spec'. Without ranges, transcript.segments replaces the whole transcript (creating it if missing). With ranges, only words starting inside the ranges are replaced by the segments inside them; a range without segments deletes its words (e.g. remove filler words tagged 'disfluency'). A segment without words keeps the existing words between start and start+duration and only applies its speaker/language - use it to reassign who spoke without resending text. Fixing or deleting words inside a segment keeps the segment; a different speaker splits it at the range edges. Without ranges and segments only transcript.speakers is applied. Speakers are matched by id: speakerMode='merge' (default) adds/renames, 'replace' sets the complete list. Times are seconds; copy them from getTranscript. The edit is one undo step; errors start with a stable code (e.g. OUT_OF_RANGE, UNKNOWN_SPEAKER, SPEAKER_IN_USE) and nothing is changed.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "itemId": {
        "description": "Project item id of the clip whose transcript to create or edit",
        "type": "string"
      },
      "ranges": {
        "description": "Non-overlapping time spans to replace. Existing words whose start lies in a range are replaced by the input segments inside it. Omit to replace the whole transcript",
        "items": {
          "properties": {
            "endTime": {
              "description": "Range end (exclusive)",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "startTime": {
              "description": "Range start (inclusive)",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            }
          },
          "required": [
            "startTime",
            "endTime"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "speakerMode": {
        "description": "merge (default) = transcript.speakers adds or renames speakers by id; replace = transcript.speakers is the complete list and omitted speakers are removed",
        "enum": [
          "merge",
          "replace"
        ],
        "type": "string"
      },
      "transcript": {
        "description": "Partial transcript document (getTranscript detail='spec' shape). Fields left out are kept",
        "properties": {
          "language": {
            "description": "Default language code for segments that omit language",
            "type": "string"
          },
          "segments": {
            "description": "Segments in time order. Omit for a speakers-only update",
            "items": {
              "properties": {
                "duration": {
                  "description": "Segment duration in seconds; only used when words is omitted",
                  "type": "number"
                },
                "language": {
                  "description": "Segment language code; defaults to the document language, then to the language of the existing segment it replaces",
                  "type": "string"
                },
                "speaker": {
                  "description": "Speaker id (UUID or id from getTranscript); must exist in the transcript or in this request's speakers. The nil UUID means no speaker. Defaults to the speaker of the existing segment it replaces",
                  "type": "string"
                },
                "start": {
                  "description": "Segment start in seconds; only used when words is omitted",
                  "type": "number"
                },
                "words": {
                  "description": "Replacement words in time order. Omit to keep the existing words between start and start+duration and only change speaker/language; [] deletes them",
                  "items": {
                    "properties": {
                      "confidence": {
                        "description": "Recognition confidence 0..1 (input default 1)",
                        "type": "number"
                      },
                      "duration": {
                        "description": "Word duration in seconds (>= 0)",
                        "type": "number"
                      },
                      "eos": {
                        "description": "True if this word ends a sentence (input default false)",
                        "type": "boolean"
                      },
                      "start": {
                        "description": "Word start in seconds from the beginning of the clip",
                        "type": "number"
                      },
                      "tags": {
                        "description": "Word tags; 'disfluency' marks filler words, 'profanity' marks profane words. Omitted in output when empty (input default [])",
                        "items": {
                          "description": "Word tag",
                          "enum": [
                            "disfluency",
                            "profanity"
                          ],
                          "type": "string"
                        },
                        "type": "array"
                      },
                      "text": {
                        "description": "Word text, including attached punctuation",
                        "type": "string"
                      },
                      "type": {
                        "description": "Entry type (input default 'word')",
                        "enum": [
                          "word",
                          "punctuation"
                        ],
                        "type": "string"
                      }
                    },
                    "required": [
                      "text",
                      "start",
                      "duration"
                    ],
                    "type": "object"
                  },
                  "type": "array"
                }
              },
              "type": "object"
            },
            "type": "array"
          },
          "speakers": {
            "description": "Speakers to add or rename (matched by id); see speakerMode",
            "items": {
              "properties": {
                "id": {
                  "description": "Speaker UUID (8-4-4-4-12)",
                  "type": "string"
                },
                "name": {
                  "description": "Speaker display name (non-empty). Omit to keep the current name; a new speaker without a name stays unnamed",
                  "type": "string"
                }
              },
              "required": [
                "id"
              ],
              "type": "object"
            },
            "type": "array"
          }
        },
        "type": "object"
      }
    },
    "required": [
      "agentProjectId",
      "itemId",
      "transcript"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "created": {
        "description": "True if the clip had no transcript before this call",
        "type": "boolean"
      },
      "segmentCount": {
        "description": "Segments in the transcript after the edit",
        "type": "integer"
      },
      "speakerCount": {
        "description": "Speakers in the transcript after the edit",
        "type": "integer"
      },
      "wordCount": {
        "description": "Words and punctuation entries in the transcript after the edit",
        "type": "integer"
      }
    },
    "required": [
      "created",
      "segmentCount",
      "wordCount",
      "speakerCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "text",
      "set",
      "speaker",
      "update",
      "transcript",
      "words",
      "premiere"
    ],
    "valueCategory": "Transcript / Content Analysis"
  }
}
```

</details>

[↑ Back to contents](#contents)

### executeMCPScript

**Execute MCP Script**

> **In plain English:** Runs a short JavaScript script that calls several other Premiere tools in one go and returns only the final result, which saves round trips. Because the script can call any tool, it can also make changes, and it is flagged as potentially destructive. Use it for multi-step jobs; the tool description says to load the programmatic-tool-calling skill before writing a script.
>
> **Key inputs:** script (an async JavaScript function body; whatever it returns becomes the result).

**Official description:** Runs JavaScript with an async `callMCPTool(name, params)` helper to chain multiple tool calls in one round-trip, returning only the script's result. Load the `programmatic-tool-calling` skill before writing a script.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `task`, `custom`, `chain`, `automation`, `batch`, `javascript`, `script`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `script` | `string` | yes | JavaScript async function body. The returned value becomes `result`. |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `result` | `string` |  | Script return value; objects are JSON-stringified, empty if none. |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "executeMCPScript",
  "title": "Execute MCP Script",
  "description": "Runs JavaScript with an async `callMCPTool(name, params)` helper to chain multiple tool calls in one round-trip, returning only the script's result. Load the `programmatic-tool-calling` skill before writing a script.",
  "inputSchema": {
    "properties": {
      "script": {
        "description": "JavaScript async function body. The returned value becomes `result`.",
        "type": "string"
      }
    },
    "required": [
      "script"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "result": {
        "description": "Script return value; objects are JSON-stringified, empty if none.",
        "type": "string"
      }
    },
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "task",
      "custom",
      "chain",
      "automation",
      "batch",
      "javascript",
      "script",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### exportMedia

**Export Media**

> **In plain English:** Exports a sequence or clip to a media file using an encoder preset. Direct mode renders inside Premiere Pro and waits until the file is written, but only works for sequences. AME mode queues the job in Adobe Media Encoder and returns right away, and needs AME installed. It does not change the source media or the project.
>
> **Key inputs:** itemId of the sequence or clip; preset (a .epr file path or a presetId from getExportPresets); outputPath (the parent folder must already exist); mode (direct or ame); exportRange (full or inToOut).

**Official description:** Exports a sequence or clip to a media file using an encoder preset. mode='direct' (default): renders in Premiere Pro, blocks until written, no AME needed, sequences only. mode='ame': queues in Adobe Media Encoder (out of process), returns once queued (status 'queued'), needs AME installed, sequences and clips. preset: .epr file path or a presetId from [`getExportPresets`](#getexportpresets) (AME requires a file path). exportRange='full' (default) or 'inToOut' (enabled work area, else in/out points). outputPath's parent directory must exist. Does not modify source media or the project.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `files`, `preset`, `media`, `render`, `sequence`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `exportRange` | `"full"` \| `"inToOut"` |  | 'full' (default) = entire item; 'inToOut' = enabled work area, else in/out points |
| `itemId` | `string` | yes | Project item id of the sequence or clip to export |
| `mode` | `"direct"` \| `"ame"` |  | 'direct' (default): render in Premiere Pro, blocks, sequences only, no AME. 'ame': queue in Adobe Media Encoder, returns immediately, needs AME. |
| `outputPath` | `string` | yes | Absolute output file path; parent directory must exist and the extension should match the preset's format |
| `preset` | `string` | yes | .epr preset file path or a presetId from [`getExportPresets`](#getexportpresets) (AME mode requires a file path) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `exportRange` | `string` | yes | 'full' or 'inToOut' |
| `itemType` | `string` | yes | 'sequence' or 'clip' |
| `mode` | `string` | yes | 'direct' or 'ame' |
| `outputPath` | `string` | yes | Output file path written/queued |
| `status` | `string` | yes | 'complete' (direct export finished) or 'queued' (AME job queued) |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "exportMedia",
  "title": "Export Media",
  "description": "Exports a sequence or clip to a media file using an encoder preset. mode='direct' (default): renders in Premiere Pro, blocks until written, no AME needed, sequences only. mode='ame': queues in Adobe Media Encoder (out of process), returns once queued (status 'queued'), needs AME installed, sequences and clips. preset: .epr file path or a presetId from getExportPresets (AME requires a file path). exportRange='full' (default) or 'inToOut' (enabled work area, else in/out points). outputPath's parent directory must exist. Does not modify source media or the project.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "exportRange": {
        "description": "'full' (default) = entire item; 'inToOut' = enabled work area, else in/out points",
        "enum": [
          "full",
          "inToOut"
        ],
        "type": "string"
      },
      "itemId": {
        "description": "Project item id of the sequence or clip to export",
        "type": "string"
      },
      "mode": {
        "description": "'direct' (default): render in Premiere Pro, blocks, sequences only, no AME. 'ame': queue in Adobe Media Encoder, returns immediately, needs AME.",
        "enum": [
          "direct",
          "ame"
        ],
        "type": "string"
      },
      "outputPath": {
        "description": "Absolute output file path; parent directory must exist and the extension should match the preset's format",
        "type": "string"
      },
      "preset": {
        "description": ".epr preset file path or a presetId from getExportPresets (AME mode requires a file path)",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "itemId",
      "outputPath",
      "preset"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "exportRange": {
        "description": "'full' or 'inToOut'",
        "type": "string"
      },
      "itemType": {
        "description": "'sequence' or 'clip'",
        "type": "string"
      },
      "mode": {
        "description": "'direct' or 'ame'",
        "type": "string"
      },
      "outputPath": {
        "description": "Output file path written/queued",
        "type": "string"
      },
      "status": {
        "description": "'complete' (direct export finished) or 'queued' (AME job queued)",
        "type": "string"
      }
    },
    "required": [
      "status",
      "itemType",
      "mode",
      "exportRange",
      "outputPath"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "files",
      "preset",
      "media",
      "render",
      "sequence",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getAppliedEffects

**Get Applied Effects**

> **In plain English:** Read-only. Lists the effects already applied to a timeline clip or a master clip. Use it to see what is on a clip, then pass the returned componentIds to getEffectParams to read their settings.
>
> **Key inputs:** sequenceId and nodeId for a timeline clip, or itemId for a master clip.

**Official description:** Returns the effects already applied to a timeline clip or master clip. Pass a componentId to [`getEffectParams`](#geteffectparams) to inspect its parameter values.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `read`, `applied`, `effect`, `premiere`

*Input constraint:* Exactly one of: [sequenceId, nodeId] or [itemId].

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Project id from [`getOpenProjects`](#getopenprojects) |
| `itemId` | `string` |  | Project item id for master clip target |
| `nodeId` | `integer` |  | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure) (requires sequenceId) |
| `sequenceId` | `string` |  | Sequence id for timeline clip target (requires nodeId) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `components` | `object \| array` | yes | Also accepts: array (Applied effects in order of application (timeline clip target)) |
| `components.audio` | `array<object>` |  | Audio effects (omitted when no audio effects are applied) |
| `components.audio[].childComponents` | `array<object>` |  | Nested components owned by this compound component |
| `components.audio[].childComponents[].componentId` | `integer` | yes | Nested component ID; pass to [`getEffectParams`](#geteffectparams) |
| `components.audio[].childComponents[].compoundType` | `string` |  | Compound component type |
| `components.audio[].childComponents[].displayName` | `string` | yes | Human-readable nested effect name |
| `components.audio[].childComponents[].isBypassed` | `boolean` | yes | True if the effect is disabled |
| `components.audio[].childComponents[].isIntrinsic` | `boolean` | yes | True if the effect is built-in and cannot be removed |
| `components.audio[].childComponents[].matchName` | `string` | yes | Stable nested effect identifier |
| `components.audio[].childComponents[].mediaType` | `"video"` \| `"audio"` | yes | Effect media type |
| `components.audio[].childComponents[].paramCount` | `integer` | yes | Number of adjustable parameters |
| `components.audio[].componentId` | `integer` | yes | Component ID within the chain; pass to [`getEffectParams`](#geteffectparams) |
| `components.audio[].compoundType` | `string` |  | Compound component type |
| `components.audio[].displayName` | `string` | yes | Human-readable effect name |
| `components.audio[].isBypassed` | `boolean` | yes | True if the effect is disabled |
| `components.audio[].isIntrinsic` | `boolean` | yes | True if the effect is built-in and cannot be removed |
| `components.audio[].matchName` | `string` | yes | Stable effect identifier |
| `components.audio[].mediaType` | `"video"` \| `"audio"` | yes | Effect media type |
| `components.audio[].paramCount` | `integer` | yes | Number of adjustable parameters |
| `components.video` | `array<object>` |  | Video effects (omitted when no video effects are applied) |
| `components.video[].childComponents` | `array<object>` |  | Nested components owned by this compound component |
| `components.video[].childComponents[].componentId` | `integer` | yes | Nested component ID; pass to [`getEffectParams`](#geteffectparams) |
| `components.video[].childComponents[].compoundType` | `string` |  | Compound component type |
| `components.video[].childComponents[].displayName` | `string` | yes | Human-readable nested effect name |
| `components.video[].childComponents[].isBypassed` | `boolean` | yes | True if the effect is disabled |
| `components.video[].childComponents[].isIntrinsic` | `boolean` | yes | True if the effect is built-in and cannot be removed |
| `components.video[].childComponents[].matchName` | `string` | yes | Stable nested effect identifier |
| `components.video[].childComponents[].mediaType` | `"video"` \| `"audio"` | yes | Effect media type |
| `components.video[].childComponents[].paramCount` | `integer` | yes | Number of adjustable parameters |
| `components.video[].componentId` | `integer` | yes | Component ID within the chain; pass to [`getEffectParams`](#geteffectparams) |
| `components.video[].compoundType` | `string` |  | Compound component type |
| `components.video[].displayName` | `string` | yes | Human-readable effect name |
| `components.video[].isBypassed` | `boolean` | yes | True if the effect is disabled |
| `components.video[].isIntrinsic` | `boolean` | yes | True if the effect is built-in and cannot be removed |
| `components.video[].matchName` | `string` | yes | Stable effect identifier |
| `components.video[].mediaType` | `"video"` \| `"audio"` | yes | Effect media type |
| `components.video[].paramCount` | `integer` | yes | Number of adjustable parameters |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getAppliedEffects",
  "title": "Get Applied Effects",
  "description": "Returns the effects already applied to a timeline clip or master clip. Pass a componentId to getEffectParams to inspect its parameter values.",
  "inputSchema": {
    "description": "Exactly one of: [sequenceId, nodeId] or [itemId].",
    "properties": {
      "agentProjectId": {
        "description": "Project id from getOpenProjects",
        "type": "string"
      },
      "itemId": {
        "description": "Project item id for master clip target",
        "type": "string"
      },
      "nodeId": {
        "description": "Track-item nodeId from getSequenceStructure (requires sequenceId)",
        "type": "integer"
      },
      "sequenceId": {
        "description": "Sequence id for timeline clip target (requires nodeId)",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "components": {
        "description": "Also accepts: array (Applied effects in order of application (timeline clip target))",
        "properties": {
          "audio": {
            "description": "Audio effects (omitted when no audio effects are applied)",
            "items": {
              "properties": {
                "childComponents": {
                  "description": "Nested components owned by this compound component",
                  "items": {
                    "properties": {
                      "componentId": {
                        "description": "Nested component ID; pass to getEffectParams",
                        "type": "integer"
                      },
                      "compoundType": {
                        "description": "Compound component type",
                        "type": "string"
                      },
                      "displayName": {
                        "description": "Human-readable nested effect name",
                        "type": "string"
                      },
                      "isBypassed": {
                        "description": "True if the effect is disabled",
                        "type": "boolean"
                      },
                      "isIntrinsic": {
                        "description": "True if the effect is built-in and cannot be removed",
                        "type": "boolean"
                      },
                      "matchName": {
                        "description": "Stable nested effect identifier",
                        "type": "string"
                      },
                      "mediaType": {
                        "description": "Effect media type",
                        "enum": [
                          "video",
                          "audio"
                        ],
                        "type": "string"
                      },
                      "paramCount": {
                        "description": "Number of adjustable parameters",
                        "type": "integer"
                      }
                    },
                    "required": [
                      "componentId",
                      "matchName",
                      "displayName",
                      "mediaType",
                      "isIntrinsic",
                      "isBypassed",
                      "paramCount"
                    ],
                    "type": "object"
                  },
                  "type": "array"
                },
                "componentId": {
                  "description": "Component ID within the chain; pass to getEffectParams",
                  "type": "integer"
                },
                "compoundType": {
                  "description": "Compound component type",
                  "type": "string"
                },
                "displayName": {
                  "description": "Human-readable effect name",
                  "type": "string"
                },
                "isBypassed": {
                  "description": "True if the effect is disabled",
                  "type": "boolean"
                },
                "isIntrinsic": {
                  "description": "True if the effect is built-in and cannot be removed",
                  "type": "boolean"
                },
                "matchName": {
                  "description": "Stable effect identifier",
                  "type": "string"
                },
                "mediaType": {
                  "description": "Effect media type",
                  "enum": [
                    "video",
                    "audio"
                  ],
                  "type": "string"
                },
                "paramCount": {
                  "description": "Number of adjustable parameters",
                  "type": "integer"
                }
              },
              "required": [
                "componentId",
                "matchName",
                "displayName",
                "mediaType",
                "isIntrinsic",
                "isBypassed",
                "paramCount"
              ],
              "type": "object"
            },
            "type": "array"
          },
          "video": {
            "description": "Video effects (omitted when no video effects are applied)",
            "items": {
              "properties": {
                "childComponents": {
                  "description": "Nested components owned by this compound component",
                  "items": {
                    "properties": {
                      "componentId": {
                        "description": "Nested component ID; pass to getEffectParams",
                        "type": "integer"
                      },
                      "compoundType": {
                        "description": "Compound component type",
                        "type": "string"
                      },
                      "displayName": {
                        "description": "Human-readable nested effect name",
                        "type": "string"
                      },
                      "isBypassed": {
                        "description": "True if the effect is disabled",
                        "type": "boolean"
                      },
                      "isIntrinsic": {
                        "description": "True if the effect is built-in and cannot be removed",
                        "type": "boolean"
                      },
                      "matchName": {
                        "description": "Stable nested effect identifier",
                        "type": "string"
                      },
                      "mediaType": {
                        "description": "Effect media type",
                        "enum": [
                          "video",
                          "audio"
                        ],
                        "type": "string"
                      },
                      "paramCount": {
                        "description": "Number of adjustable parameters",
                        "type": "integer"
                      }
                    },
                    "required": [
                      "componentId",
                      "matchName",
                      "displayName",
                      "mediaType",
                      "isIntrinsic",
                      "isBypassed",
                      "paramCount"
                    ],
                    "type": "object"
                  },
                  "type": "array"
                },
                "componentId": {
                  "description": "Component ID within the chain; pass to getEffectParams",
                  "type": "integer"
                },
                "compoundType": {
                  "description": "Compound component type",
                  "type": "string"
                },
                "displayName": {
                  "description": "Human-readable effect name",
                  "type": "string"
                },
                "isBypassed": {
                  "description": "True if the effect is disabled",
                  "type": "boolean"
                },
                "isIntrinsic": {
                  "description": "True if the effect is built-in and cannot be removed",
                  "type": "boolean"
                },
                "matchName": {
                  "description": "Stable effect identifier",
                  "type": "string"
                },
                "mediaType": {
                  "description": "Effect media type",
                  "enum": [
                    "video",
                    "audio"
                  ],
                  "type": "string"
                },
                "paramCount": {
                  "description": "Number of adjustable parameters",
                  "type": "integer"
                }
              },
              "required": [
                "componentId",
                "matchName",
                "displayName",
                "mediaType",
                "isIntrinsic",
                "isBypassed",
                "paramCount"
              ],
              "type": "object"
            },
            "type": "array"
          }
        },
        "type": [
          "object",
          "array"
        ]
      }
    },
    "required": [
      "components"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "read",
      "applied",
      "effect",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getAppliedTransitions

**Get Applied Transitions**

> **In plain English:** Read-only. Shows the transitions attached to the start or end edges of one or more timeline clips. Use it to check which transitions are already in place before adding or removing any.
>
> **Key inputs:** sequenceId; nodeIds (one or more clip node IDs).

**Official description:** Returns the transition(s) attached to one or more timeline clips' head/tail edges.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `read`, `applied`, `transition`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `nodeIds` | `array<integer>` | yes | One or more track-item nodeIds |
| `sequenceId` | `string` | yes | Project item id of the sequence |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items that failed |
| `results` | `array<object>` | yes | Per-item results in request order |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].headTransition` | `object` |  | Transition attached to this clip's head edge |
| `results[].headTransition.alignment` | `number` | yes | Cutpoint alignment 0.0 (left) - 1.0 (right) within the transition |
| `results[].headTransition.endPercent` | `number` |  | Video only: transition curve end 0.0-1.0 |
| `results[].headTransition.nodeId` | `integer` |  | Stable runtime id for this transition |
| `results[].headTransition.startPercent` | `number` |  | Video only: transition curve start 0.0-1.0 |
| `results[].headTransition.transitionMatchName` | `string` | yes | Transition match name |
| `results[].headTransition.transitionName` | `string` | yes | Transition display name |
| `results[].nodeId` | `integer` | yes | Requested nodeId |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `results[].tailTransition` | `object` |  | Transition attached to this clip's tail edge |
| `results[].tailTransition.alignment` | `number` | yes | Cutpoint alignment 0.0 (left) - 1.0 (right) within the transition |
| `results[].tailTransition.endPercent` | `number` |  | Video only: transition curve end 0.0-1.0 |
| `results[].tailTransition.nodeId` | `integer` |  | Stable runtime id for this transition |
| `results[].tailTransition.startPercent` | `number` |  | Video only: transition curve start 0.0-1.0 |
| `results[].tailTransition.transitionMatchName` | `string` | yes | Transition match name |
| `results[].tailTransition.transitionName` | `string` | yes | Transition display name |
| `successCount` | `integer` | yes | Number of items processed successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getAppliedTransitions",
  "title": "Get Applied Transitions",
  "description": "Returns the transition(s) attached to one or more timeline clips' head/tail edges.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "nodeIds": {
        "description": "One or more track-item nodeIds",
        "items": {
          "description": "Stable runtime id of a track item",
          "type": "integer"
        },
        "type": "array"
      },
      "sequenceId": {
        "description": "Project item id of the sequence",
        "type": "string"
      }
    },
    "required": [
      "sequenceId",
      "nodeIds",
      "agentProjectId"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-item results in request order",
        "items": {
          "properties": {
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "headTransition": {
              "description": "Transition attached to this clip's head edge",
              "properties": {
                "alignment": {
                  "description": "Cutpoint alignment 0.0 (left) - 1.0 (right) within the transition",
                  "type": "number"
                },
                "endPercent": {
                  "description": "Video only: transition curve end 0.0-1.0",
                  "type": "number"
                },
                "nodeId": {
                  "description": "Stable runtime id for this transition",
                  "type": "integer"
                },
                "startPercent": {
                  "description": "Video only: transition curve start 0.0-1.0",
                  "type": "number"
                },
                "transitionMatchName": {
                  "description": "Transition match name",
                  "type": "string"
                },
                "transitionName": {
                  "description": "Transition display name",
                  "type": "string"
                }
              },
              "required": [
                "transitionName",
                "transitionMatchName",
                "alignment"
              ],
              "type": "object"
            },
            "nodeId": {
              "description": "Requested nodeId",
              "type": "integer"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            },
            "tailTransition": {
              "description": "Transition attached to this clip's tail edge",
              "properties": {
                "alignment": {
                  "description": "Cutpoint alignment 0.0 (left) - 1.0 (right) within the transition",
                  "type": "number"
                },
                "endPercent": {
                  "description": "Video only: transition curve end 0.0-1.0",
                  "type": "number"
                },
                "nodeId": {
                  "description": "Stable runtime id for this transition",
                  "type": "integer"
                },
                "startPercent": {
                  "description": "Video only: transition curve start 0.0-1.0",
                  "type": "number"
                },
                "transitionMatchName": {
                  "description": "Transition match name",
                  "type": "string"
                },
                "transitionName": {
                  "description": "Transition display name",
                  "type": "string"
                }
              },
              "required": [
                "transitionName",
                "transitionMatchName",
                "alignment"
              ],
              "type": "object"
            }
          },
          "required": [
            "nodeId",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items processed successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "read",
      "applied",
      "transition",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getAvailableEffects

**Get Available Effects**

> **In plain English:** Read-only. Lists the video and audio effects and transitions Premiere offers, optionally narrowed by name or type. Use it to find the exact name of an effect before adding it. Non-legacy effects are preferred over ones labeled Legacy unless you ask for them.
>
> **Key inputs:** nameFilter (text that appears in the effect name); resultType (effects, transitions, or all); mediaType; sequenceId and nodeId if you want audio compatibility for a specific clip.

**Official description:** List applicable video/audio effects or transitions. Filter by resultType and uiName substring. For audio-effect compatibility, include the target clip IDs. Use returned matchName with [`addEffects`](#addeffects) or [`addTransitions`](#addtransitions). Prefer non-legacy effects over "(Legacy)" ones unless explicitly requested.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `search`, `available`, `category`, `effect`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` |  | Project id from [`getOpenProjects`](#getopenprojects) (required when sequenceId + nodeId are supplied) |
| `includeCategories` | `boolean` |  | Include category per result (video-only for effects; both media types for transitions; default false) |
| `mediaType` | `"video"` \| `"audio"` | yes | Media type to enumerate |
| `nameFilter` | `string` |  | Case-insensitive substring filter applied to uiName |
| `nodeId` | `integer` |  | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure) (requires sequenceId + agentProjectId) |
| `resultType` | `"effects"` \| `"transitions"` \| `"all"` |  | Which lists to return: "effects", "transitions", or "all" (default) |
| `sequenceId` | `string` |  | Sequence id for audio channel-layout-aware enumeration (requires nodeId + agentProjectId) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `effects` | `array<object>` |  | Available effects |
| `effects[].category` | `string` |  | Effect category name (present only when includeCategories=true and mediaType='video') |
| `effects[].compoundType` | `string` |  | Compound effect type, present for MCP-defined compound effects |
| `effects[].matchName` | `string` | yes | Stable effect identifier; pass to [`addEffects`](#addeffects) |
| `effects[].mediaType` | `"video"` \| `"audio"` | yes | Effect media type |
| `effects[].uiName` | `string` | yes | Human-readable name for display; not an API id (use matchName) |
| `transitions` | `array<object>` |  | Available transitions |
| `transitions[].category` | `string` |  | Transition category name (present only when includeCategories=true) |
| `transitions[].matchName` | `string` | yes | Stable transition identifier; pass to [`addTransitions`](#addtransitions) |
| `transitions[].mediaType` | `"video"` \| `"audio"` | yes | Transition media type |
| `transitions[].uiName` | `string` | yes | Human-readable name for display; not an API id (use matchName) |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getAvailableEffects",
  "title": "Get Available Effects",
  "description": "List applicable video/audio effects or transitions. Filter by resultType and uiName substring. For audio-effect compatibility, include the target clip IDs. Use returned matchName with addEffects or addTransitions. Prefer non-legacy effects over \"(Legacy)\" ones unless explicitly requested.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Project id from getOpenProjects (required when sequenceId + nodeId are supplied)",
        "type": "string"
      },
      "includeCategories": {
        "description": "Include category per result (video-only for effects; both media types for transitions; default false)",
        "type": "boolean"
      },
      "mediaType": {
        "description": "Media type to enumerate",
        "enum": [
          "video",
          "audio"
        ],
        "type": "string"
      },
      "nameFilter": {
        "description": "Case-insensitive substring filter applied to uiName",
        "type": "string"
      },
      "nodeId": {
        "description": "Track-item nodeId from getSequenceStructure (requires sequenceId + agentProjectId)",
        "type": "integer"
      },
      "resultType": {
        "description": "Which lists to return: \"effects\", \"transitions\", or \"all\" (default)",
        "enum": [
          "effects",
          "transitions",
          "all"
        ],
        "type": "string"
      },
      "sequenceId": {
        "description": "Sequence id for audio channel-layout-aware enumeration (requires nodeId + agentProjectId)",
        "type": "string"
      }
    },
    "required": [
      "mediaType"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "effects": {
        "description": "Available effects",
        "items": {
          "properties": {
            "category": {
              "description": "Effect category name (present only when includeCategories=true and mediaType='video')",
              "type": "string"
            },
            "compoundType": {
              "description": "Compound effect type, present for MCP-defined compound effects",
              "type": "string"
            },
            "matchName": {
              "description": "Stable effect identifier; pass to addEffects",
              "type": "string"
            },
            "mediaType": {
              "description": "Effect media type",
              "enum": [
                "video",
                "audio"
              ],
              "type": "string"
            },
            "uiName": {
              "description": "Human-readable name for display; not an API id (use matchName)",
              "type": "string"
            }
          },
          "required": [
            "matchName",
            "uiName",
            "mediaType"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "transitions": {
        "description": "Available transitions",
        "items": {
          "properties": {
            "category": {
              "description": "Transition category name (present only when includeCategories=true)",
              "type": "string"
            },
            "matchName": {
              "description": "Stable transition identifier; pass to addTransitions",
              "type": "string"
            },
            "mediaType": {
              "description": "Transition media type",
              "enum": [
                "video",
                "audio"
              ],
              "type": "string"
            },
            "uiName": {
              "description": "Human-readable name for display; not an API id (use matchName)",
              "type": "string"
            }
          },
          "required": [
            "matchName",
            "uiName",
            "mediaType"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "search",
      "available",
      "category",
      "effect",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getClipMetadata

**Get Clip Metadata**

> **In plain English:** Read-only. Returns information about project clips, such as duration, frame rate, codec, resolution, file path and XMP metadata fields like title or description. A discover mode first lists which fields actually have values, and results come back in pages. Use it to look up or audit clip details.
>
> **Key inputs:** itemIds (clips to query); mode (select or discover); fields (for select); pattern (optional text filter for discover); cursor for the next page.

**Official description:** Returns metadata for clips by id. mode=select (default) returns the values of the requested fields: media fields and XMP metadata paths. mode=discover lists the field names that hold a value for each clip, optionally filtered by a regex pattern. Paginated: pass nextCursor back as cursor with otherwise unchanged params.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `framerate`, `codec`, `resolution`, `metadata`, `media`, `duration`, `clip`, `premiere`

**_meta:** `{"valueCategory": "Read / Inspect"}`

*Input constraint:* Exactly one of: [fields] or [mode].

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `cursor` | `string` |  | Opaque token from a prior nextCursor; pass unchanged together with the same agentProjectId, itemIds, mode, fields and pattern |
| `fields` | `array<string>` |  | Required in select mode, not allowed in discover mode. Fields to return per clip. Built-in fields: colorLabel, hasVideo, hasAudio, duration, start, end, inPoint, outPoint, width, height, frameRate, pixelAspectRatio, fieldType, alphaType, colorSpace, codec, audioChannels, sampleRate, filePath, fileSizeBytes. Entries containing ':' are XMP Toolkit path expressions (prefix:property, e.g. dc:title, dc:subject[1], xmpDM:duration, xmp:CreateDate) read from the file's XMP and the clip's Premiere project metadata. |
| `itemIds` | `array<string>` | yes | Clip ids to query, e.g. from [`getProjectItems`](#getprojectitems) |
| `limit` | `integer` |  | Max clips per page (default 50, 0 = totalCount only); a page may end earlier when its results grow large |
| `mode` | `"select"` \| `"discover"` |  | select (default): return the values of fields. discover: list the field names that hold a value for each clip, to pass as fields in select mode |
| `pattern` | `string` |  | Discover mode only. Case-insensitive ECMAScript regex matched anywhere in a field name (e.g. '^dc:', 'rate$', 'duration\|codec'); omit to list all fields |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Rows on this page with status error |
| `hasMore` | `boolean` | yes | Whether more clips follow this page |
| `nextCursor` | `string` |  | Pass as cursor for the next page; absent when hasMore is false |
| `results` | `array<object>` | yes | Rows on this page, in request order |
| `results[].availableFields` | `array<string>` |  | Discover mode: built-in field names and top-level XMP paths that hold a value for this clip, filtered by pattern; pass them as fields in select mode |
| `results[].error` | `string` |  | Why this item could not be read, e.g. not a clip |
| `results[].itemId` | `string` | yes | Stable project item id; pass to [`getClipMetadata`](#getclipmetadata), moveProjectItems, etc. |
| `results[].name` | `string` |  | Item display name |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `results[].values` | `array<object>` |  | Select mode: one entry per requested field, in request order |
| `results[].values[].field` | `string` | yes | Requested field: built-in name or XMP path |
| `results[].values[].truncated` | `boolean` |  | True when value was cut short because it is too large; request a narrower XMP child path (e.g. xmpMM:History[3]) |
| `results[].values[].value` | `string \| number \| boolean \| array \| object` |  | The field's value: a string, number, boolean, array or object depending on the field; times are {seconds}. Absent when not set At least one of: string, or number, or boolean, or array, or object |
| `successCount` | `integer` | yes | Rows on this page with status ok |
| `totalCount` | `integer` | yes | Number of distinct itemIds across all pages |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getClipMetadata",
  "title": "Get Clip Metadata",
  "description": "Returns metadata for clips by id. mode=select (default) returns the values of the requested fields: media fields and XMP metadata paths. mode=discover lists the field names that hold a value for each clip, optionally filtered by a regex pattern. Paginated: pass nextCursor back as cursor with otherwise unchanged params.",
  "inputSchema": {
    "description": "Exactly one of: [fields] or [mode].",
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "cursor": {
        "description": "Opaque token from a prior nextCursor; pass unchanged together with the same agentProjectId, itemIds, mode, fields and pattern",
        "type": "string"
      },
      "fields": {
        "description": "Required in select mode, not allowed in discover mode. Fields to return per clip. Built-in fields: colorLabel, hasVideo, hasAudio, duration, start, end, inPoint, outPoint, width, height, frameRate, pixelAspectRatio, fieldType, alphaType, colorSpace, codec, audioChannels, sampleRate, filePath, fileSizeBytes. Entries containing ':' are XMP Toolkit path expressions (prefix:property, e.g. dc:title, dc:subject[1], xmpDM:duration, xmp:CreateDate) read from the file's XMP and the clip's Premiere project metadata.",
        "items": {
          "type": "string"
        },
        "type": "array"
      },
      "itemIds": {
        "description": "Clip ids to query, e.g. from getProjectItems",
        "items": {
          "type": "string"
        },
        "type": "array"
      },
      "limit": {
        "description": "Max clips per page (default 50, 0 = totalCount only); a page may end earlier when its results grow large",
        "type": "integer"
      },
      "mode": {
        "description": "select (default): return the values of fields. discover: list the field names that hold a value for each clip, to pass as fields in select mode",
        "enum": [
          "select",
          "discover"
        ],
        "type": "string"
      },
      "pattern": {
        "description": "Discover mode only. Case-insensitive ECMAScript regex matched anywhere in a field name (e.g. '^dc:', 'rate$', 'duration|codec'); omit to list all fields",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "itemIds"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Rows on this page with status error",
        "type": "integer"
      },
      "hasMore": {
        "description": "Whether more clips follow this page",
        "type": "boolean"
      },
      "nextCursor": {
        "description": "Pass as cursor for the next page; absent when hasMore is false",
        "type": "string"
      },
      "results": {
        "description": "Rows on this page, in request order",
        "items": {
          "properties": {
            "availableFields": {
              "description": "Discover mode: built-in field names and top-level XMP paths that hold a value for this clip, filtered by pattern; pass them as fields in select mode",
              "items": {
                "type": "string"
              },
              "type": "array"
            },
            "error": {
              "description": "Why this item could not be read, e.g. not a clip",
              "type": "string"
            },
            "itemId": {
              "description": "Stable project item id; pass to getClipMetadata, moveProjectItems, etc.",
              "type": "string"
            },
            "name": {
              "description": "Item display name",
              "type": "string"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            },
            "values": {
              "description": "Select mode: one entry per requested field, in request order",
              "items": {
                "properties": {
                  "field": {
                    "description": "Requested field: built-in name or XMP path",
                    "type": "string"
                  },
                  "truncated": {
                    "description": "True when value was cut short because it is too large; request a narrower XMP child path (e.g. xmpMM:History[3])",
                    "type": "boolean"
                  },
                  "value": {
                    "description": "The field's value: a string, number, boolean, array or object depending on the field; times are {seconds}. Absent when not set At least one of: string, or number, or boolean, or array, or object",
                    "type": [
                      "string",
                      "number",
                      "boolean",
                      "array",
                      "object"
                    ]
                  }
                },
                "required": [
                  "field"
                ],
                "type": "object"
              },
              "type": "array"
            }
          },
          "required": [
            "itemId",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Rows on this page with status ok",
        "type": "integer"
      },
      "totalCount": {
        "description": "Number of distinct itemIds across all pages",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount",
      "totalCount",
      "hasMore"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "framerate",
      "codec",
      "resolution",
      "metadata",
      "media",
      "duration",
      "clip",
      "premiere"
    ],
    "valueCategory": "Read / Inspect"
  }
}
```

</details>

[↑ Back to contents](#contents)

### getColorClipMetadata

**Get Color Clip Metadata**

> **In plain English:** Read-only. Reads the Color page Clip Grid notes for timeline clips: scene, shot, log note, description, tape name, codec, clip ID, date created, and whether the clip is graded. It handles many clips in one call and reports errors per clip.
>
> **Key inputs:** requests (each with a sequenceId and nodeId for a timeline clip).

**Official description:** Reads Color page Clip Grid metadata for the timeline track items in `requests` (each sequenceId + nodeId), in one call. Requests may span sequences and resolve independently, each reporting its fields or its own `error` in `results` (same order). Per item: itemId (the master clip's project-item id), codecDescription, scene, shot, logNote, description, tapeName, clipId, dateCreated, isGraded.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `framerate`, `codec`, `resolution`, `metadata`, `track`, `premiere`, `clip`, `color`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `requests` | `array<object>` | yes | Batch of track items to read metadata for. Requests may span sequences; each reports its own metadata or `error` in `results`. |
| `requests[].nodeId` | `integer` | yes | Track item nodeId from [`getSequenceStructure`](#getsequencestructure) (must be a clip) |
| `requests[].sequenceId` | `string` | yes | Sequence id containing the target track item |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `results` | `array<object>` | yes | One result per request, in the same order |
| `results[].clipId` | `string` |  | Clip ID log field |
| `results[].codecDescription` | `string` |  | Human-readable codec description (the value Clip Grid filters on) |
| `results[].dateCreated` | `string` |  | Media creation date |
| `results[].description` | `string` |  | Clip description log field |
| `results[].error` | `string` |  | Error message if this request failed |
| `results[].isGraded` | `boolean` |  | An NCX color grade is applied |
| `results[].itemId` | `string` |  | Master clip project-item id (use it to look up frame size, frameRate, codec and filePath) |
| `results[].logNote` | `string` |  | Log note |
| `results[].nodeId` | `integer` |  | Echoed nodeId |
| `results[].scene` | `string` |  | Scene log field |
| `results[].sequenceId` | `string` |  | Echoed sequenceId |
| `results[].shot` | `string` |  | Shot/Take log field |
| `results[].tapeName` | `string` |  | Tape/reel name |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getColorClipMetadata",
  "title": "Get Color Clip Metadata",
  "description": "Reads Color page Clip Grid metadata for the timeline track items in `requests` (each sequenceId + nodeId), in one call. Requests may span sequences and resolve independently, each reporting its fields or its own `error` in `results` (same order). Per item: itemId (the master clip's project-item id), codecDescription, scene, shot, logNote, description, tapeName, clipId, dateCreated, isGraded.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "requests": {
        "description": "Batch of track items to read metadata for. Requests may span sequences; each reports its own metadata or `error` in `results`.",
        "items": {
          "properties": {
            "nodeId": {
              "description": "Track item nodeId from getSequenceStructure (must be a clip)",
              "type": "integer"
            },
            "sequenceId": {
              "description": "Sequence id containing the target track item",
              "type": "string"
            }
          },
          "required": [
            "sequenceId",
            "nodeId"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "requests"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "results": {
        "description": "One result per request, in the same order",
        "items": {
          "properties": {
            "clipId": {
              "description": "Clip ID log field",
              "type": "string"
            },
            "codecDescription": {
              "description": "Human-readable codec description (the value Clip Grid filters on)",
              "type": "string"
            },
            "dateCreated": {
              "description": "Media creation date",
              "type": "string"
            },
            "description": {
              "description": "Clip description log field",
              "type": "string"
            },
            "error": {
              "description": "Error message if this request failed",
              "type": "string"
            },
            "isGraded": {
              "description": "An NCX color grade is applied",
              "type": "boolean"
            },
            "itemId": {
              "description": "Master clip project-item id (use it to look up frame size, frameRate, codec and filePath)",
              "type": "string"
            },
            "logNote": {
              "description": "Log note",
              "type": "string"
            },
            "nodeId": {
              "description": "Echoed nodeId",
              "type": "integer"
            },
            "scene": {
              "description": "Scene log field",
              "type": "string"
            },
            "sequenceId": {
              "description": "Echoed sequenceId",
              "type": "string"
            },
            "shot": {
              "description": "Shot/Take log field",
              "type": "string"
            },
            "tapeName": {
              "description": "Tape/reel name",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "results"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "framerate",
      "codec",
      "resolution",
      "metadata",
      "track",
      "premiere",
      "clip",
      "color"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getColorEffect

**Get Color Effect**

> **In plain English:** Read-only. Returns the full color grade of a clip or sequence as one nested tree showing each adjustment, style, LUT or filter with its parameter values. Use it to inspect a grade before editing it. If no grade is attached, it says so.
>
> **Key inputs:** target (a clip with sequenceId and nodeId, or a sequence with sequenceId); agentProjectId.

**Official description:** Reads a target's whole NCX color grade as one recursive tree. Each node has componentId, componentPath, matchName, displayName, and params (with values); compounds also carry `compoundType` (colorEffect root; clipBucket/sequenceBucketColor/effectsGroup buckets; colorAdjust/colorStyle operations; colorTexture Detail) and `children`. Leaves (filters/LUT) have neither -- so `compoundType` present means the node is a compound. Target: clip (type "clip", sequenceId + nodeId) or sequence (type "sequence", sequenceId). With no grade attached, `attached` is false and `compound` omitted.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `target` | `object` | yes |  |
| `target.nodeId` | `integer` |  | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure) (required when type is "clip") |
| `target.sequenceId` | `string` | yes | Sequence id |
| `target.type` | `"clip"` \| `"sequence"` | yes | "clip" (sequenceId + nodeId) or "sequence" (sequenceId) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `attached` | `boolean` | yes | True if an NCX Color Effect is attached to the target |
| `compound` | `object` |  |  |
| `compound.children` | `array<object>` |  | Child nodes when compound (recursive: buckets -> operations -> effects) |
| `compound.children[].componentId` | `integer` | yes | Component id |
| `compound.children[].componentPath` | `array<integer>` | yes | Full componentPath (root -> this node); wrap a top-level id as [id] |
| `compound.children[].compoundType` | `"colorEffect"` \| `"clipBucket"` \| `"sequenceBucketColor"` \| `"effectsGroup"` \| `"colorAdjust"` \| `"colorStyle"` \| `"colorTexture"` \| `"unknown"` |  | Compound kind; present iff this node is a compound (absent on a leaf filter/LUT) |
| `compound.children[].displayName` | `string` | yes | Human-readable name |
| `compound.children[].exposureZones` | `array<object>` |  | Color And Contrast shadow/highlight zones; present inside an Adjust, absent in a Style. Edit via [`editColorEffect`](#editcoloreffect)'s exposureZone* actions. |
| `compound.children[].exposureZones[].boundary` | `number` | yes | Zone threshold |
| `compound.children[].exposureZones[].direction` | `"shadow"` \| `"highlight"` | yes | Which side of midtones this zone affects |
| `compound.children[].exposureZones[].zone` | `"Highlights"` \| `"Lighter"` \| `"Lightest"` \| `"Shadows"` \| `"Darker"` \| `"Darkest"` | yes | Zone kind -- the same name shown in the Color And Contrast panel |
| `compound.children[].groupMemberNodeIds` | `array<integer>` |  | nodeIds of every clip in the group; effectsGroup only |
| `compound.children[].groupName` | `string` |  | Group display name; effectsGroup only |
| `compound.children[].hueZones` | `array<object>` |  | Present on a Color Shift leaf: its hue zones (edited via [`editColorEffect`](#editcoloreffect)'s "zone" op) |
| `compound.children[].hueZones[].hue` | `number` | yes | Hue in degrees, 0-360 |
| `compound.children[].hueZones[].isModified` | `boolean` | yes | Whether this zone's curve has been tuned |
| `compound.children[].matchName` | `string` | yes | Stable effect identifier |
| `compound.children[].params` | `array<object>` | yes | This node's own parameters |
| `compound.children[].params[].canTimeVary` | `boolean` | yes | True if keyframes can be added |
| `compound.children[].params[].controlType` | `"range"` \| `"angle"` \| `"checkbox"` \| `"color"` \| `"point"` \| `"combo"` \| `"button"` \| `"other"` | yes | UI control type |
| `compound.children[].params[].displayName` | `string` | yes | Human-readable parameter name |
| `compound.children[].params[].enumItems` | `array<string>` |  | Combo menu items (combo types only) |
| `compound.children[].params[].groupPath` | `array<string>` |  | Ordered list of group names enclosing this parameter (e.g. ["Basic Correction"] for Lumetri); absent when the parameter is at the top level |
| `compound.children[].params[].isTimeVarying` | `boolean` | yes | True if keyframes are currently set |
| `compound.children[].params[].max` | `number` |  | Maximum value (numeric types only) |
| `compound.children[].params[].min` | `number` |  | Minimum value (numeric types only) |
| `compound.children[].params[].paramIndex` | `integer` | yes | Zero-based parameter index within the component |
| `compound.children[].params[].value` | `number \| boolean \| object` |  | One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType "object"); its keys depend on the specific parameter and are shown by that param's value in [`getEffectParams`](#geteffectparams) (e.g. {x, y} point, {r, g, b, a} color) |
| `compound.children[].params[].valueType` | `"float"` \| `"int"` \| `"bool"` \| `"object"` \| `"other"` | yes | Parameter data type: "float"/"int"/"bool" are scalars; "object" is any structured value (e.g. {r,g,b,a} color, {x,y} point) whose exact keys are shown by this param's `value`; "other" is an unsupported type. |
| `compound.componentId` | `integer` | yes | Component id |
| `compound.componentPath` | `array<integer>` | yes | Full componentPath (root -> this node); wrap a top-level id as [id] |
| `compound.compoundType` | `"colorEffect"` \| `"clipBucket"` \| `"sequenceBucketColor"` \| `"effectsGroup"` \| `"colorAdjust"` \| `"colorStyle"` \| `"colorTexture"` \| `"unknown"` |  | Compound kind; present iff this node is a compound (absent on a leaf filter/LUT) |
| `compound.displayName` | `string` | yes | Human-readable name |
| `compound.exposureZones` | `array<object>` |  | Color And Contrast shadow/highlight zones; present inside an Adjust, absent in a Style. Edit via [`editColorEffect`](#editcoloreffect)'s exposureZone* actions. |
| `compound.exposureZones[].boundary` | `number` | yes | Zone threshold |
| `compound.exposureZones[].direction` | `"shadow"` \| `"highlight"` | yes | Which side of midtones this zone affects |
| `compound.exposureZones[].zone` | `"Highlights"` \| `"Lighter"` \| `"Lightest"` \| `"Shadows"` \| `"Darker"` \| `"Darkest"` | yes | Zone kind -- the same name shown in the Color And Contrast panel |
| `compound.groupMemberNodeIds` | `array<integer>` |  | nodeIds of every clip in the group; effectsGroup only |
| `compound.groupName` | `string` |  | Group display name; effectsGroup only |
| `compound.hueZones` | `array<object>` |  | Present on a Color Shift leaf: its hue zones (edited via [`editColorEffect`](#editcoloreffect)'s "zone" op) |
| `compound.hueZones[].hue` | `number` | yes | Hue in degrees, 0-360 |
| `compound.hueZones[].isModified` | `boolean` | yes | Whether this zone's curve has been tuned |
| `compound.matchName` | `string` | yes | Stable effect identifier |
| `compound.params` | `array<object>` | yes | This node's own parameters |
| `compound.params[].canTimeVary` | `boolean` | yes | True if keyframes can be added |
| `compound.params[].controlType` | `"range"` \| `"angle"` \| `"checkbox"` \| `"color"` \| `"point"` \| `"combo"` \| `"button"` \| `"other"` | yes | UI control type |
| `compound.params[].displayName` | `string` | yes | Human-readable parameter name |
| `compound.params[].enumItems` | `array<string>` |  | Combo menu items (combo types only) |
| `compound.params[].groupPath` | `array<string>` |  | Ordered list of group names enclosing this parameter (e.g. ["Basic Correction"] for Lumetri); absent when the parameter is at the top level |
| `compound.params[].isTimeVarying` | `boolean` | yes | True if keyframes are currently set |
| `compound.params[].max` | `number` |  | Maximum value (numeric types only) |
| `compound.params[].min` | `number` |  | Minimum value (numeric types only) |
| `compound.params[].paramIndex` | `integer` | yes | Zero-based parameter index within the component |
| `compound.params[].value` | `number \| boolean \| object` |  | One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType "object"); its keys depend on the specific parameter and are shown by that param's value in [`getEffectParams`](#geteffectparams) (e.g. {x, y} point, {r, g, b, a} color) |
| `compound.params[].valueType` | `"float"` \| `"int"` \| `"bool"` \| `"object"` \| `"other"` | yes | Parameter data type: "float"/"int"/"bool" are scalars; "object" is any structured value (e.g. {r,g,b,a} color, {x,y} point) whose exact keys are shown by this param's `value`; "other" is an unsupported type. |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getColorEffect",
  "title": "Get Color Effect",
  "description": "Reads a target's whole NCX color grade as one recursive tree. Each node has componentId, componentPath, matchName, displayName, and params (with values); compounds also carry `compoundType` (colorEffect root; clipBucket/sequenceBucketColor/effectsGroup buckets; colorAdjust/colorStyle operations; colorTexture Detail) and `children`. Leaves (filters/LUT) have neither -- so `compoundType` present means the node is a compound. Target: clip (type \"clip\", sequenceId + nodeId) or sequence (type \"sequence\", sequenceId). With no grade attached, `attached` is false and `compound` omitted.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "target": {
        "properties": {
          "nodeId": {
            "description": "Track-item nodeId from getSequenceStructure (required when type is \"clip\")",
            "type": "integer"
          },
          "sequenceId": {
            "description": "Sequence id",
            "type": "string"
          },
          "type": {
            "description": "\"clip\" (sequenceId + nodeId) or \"sequence\" (sequenceId)",
            "enum": [
              "clip",
              "sequence"
            ],
            "type": "string"
          }
        },
        "required": [
          "type",
          "sequenceId"
        ],
        "type": "object"
      }
    },
    "required": [
      "agentProjectId",
      "target"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "attached": {
        "description": "True if an NCX Color Effect is attached to the target",
        "type": "boolean"
      },
      "compound": {
        "properties": {
          "children": {
            "description": "Child nodes when compound (recursive: buckets -> operations -> effects)",
            "items": {
              "properties": {
                "componentId": {
                  "description": "Component id",
                  "type": "integer"
                },
                "componentPath": {
                  "description": "Full componentPath (root -> this node); wrap a top-level id as [id]",
                  "items": {
                    "description": "Component id step",
                    "type": "integer"
                  },
                  "type": "array"
                },
                "compoundType": {
                  "description": "Compound kind; present iff this node is a compound (absent on a leaf filter/LUT)",
                  "enum": [
                    "colorEffect",
                    "clipBucket",
                    "sequenceBucketColor",
                    "effectsGroup",
                    "colorAdjust",
                    "colorStyle",
                    "colorTexture",
                    "unknown"
                  ],
                  "type": "string"
                },
                "displayName": {
                  "description": "Human-readable name",
                  "type": "string"
                },
                "exposureZones": {
                  "description": "Color And Contrast shadow/highlight zones; present inside an Adjust, absent in a Style. Edit via editColorEffect's exposureZone* actions.",
                  "items": {
                    "properties": {
                      "boundary": {
                        "description": "Zone threshold",
                        "type": "number"
                      },
                      "direction": {
                        "description": "Which side of midtones this zone affects",
                        "enum": [
                          "shadow",
                          "highlight"
                        ],
                        "type": "string"
                      },
                      "zone": {
                        "description": "Zone kind -- the same name shown in the Color And Contrast panel",
                        "enum": [
                          "Highlights",
                          "Lighter",
                          "Lightest",
                          "Shadows",
                          "Darker",
                          "Darkest"
                        ],
                        "type": "string"
                      }
                    },
                    "required": [
                      "zone",
                      "direction",
                      "boundary"
                    ],
                    "type": "object"
                  },
                  "type": "array"
                },
                "groupMemberNodeIds": {
                  "description": "nodeIds of every clip in the group; effectsGroup only",
                  "items": {
                    "description": "Member clip nodeId",
                    "type": "integer"
                  },
                  "type": "array"
                },
                "groupName": {
                  "description": "Group display name; effectsGroup only",
                  "type": "string"
                },
                "hueZones": {
                  "description": "Present on a Color Shift leaf: its hue zones (edited via editColorEffect's \"zone\" op)",
                  "items": {
                    "properties": {
                      "hue": {
                        "description": "Hue in degrees, 0-360",
                        "type": "number"
                      },
                      "isModified": {
                        "description": "Whether this zone's curve has been tuned",
                        "type": "boolean"
                      }
                    },
                    "required": [
                      "hue",
                      "isModified"
                    ],
                    "type": "object"
                  },
                  "type": "array"
                },
                "matchName": {
                  "description": "Stable effect identifier",
                  "type": "string"
                },
                "params": {
                  "description": "This node's own parameters",
                  "items": {
                    "properties": {
                      "canTimeVary": {
                        "description": "True if keyframes can be added",
                        "type": "boolean"
                      },
                      "controlType": {
                        "description": "UI control type",
                        "enum": [
                          "range",
                          "angle",
                          "checkbox",
                          "color",
                          "point",
                          "combo",
                          "button",
                          "other"
                        ],
                        "type": "string"
                      },
                      "displayName": {
                        "description": "Human-readable parameter name",
                        "type": "string"
                      },
                      "enumItems": {
                        "description": "Combo menu items (combo types only)",
                        "items": {
                          "description": "Item label",
                          "type": "string"
                        },
                        "type": "array"
                      },
                      "groupPath": {
                        "description": "Ordered list of group names enclosing this parameter (e.g. [\"Basic Correction\"] for Lumetri); absent when the parameter is at the top level",
                        "items": {
                          "description": "Group name",
                          "type": "string"
                        },
                        "type": "array"
                      },
                      "isTimeVarying": {
                        "description": "True if keyframes are currently set",
                        "type": "boolean"
                      },
                      "max": {
                        "description": "Maximum value (numeric types only)",
                        "type": "number"
                      },
                      "min": {
                        "description": "Minimum value (numeric types only)",
                        "type": "number"
                      },
                      "paramIndex": {
                        "description": "Zero-based parameter index within the component",
                        "type": "integer"
                      },
                      "value": {
                        "description": "One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType \"object\"); its keys depend on the specific parameter and are shown by that param's value in getEffectParams (e.g. {x, y} point, {r, g, b, a} color)",
                        "type": [
                          "number",
                          "boolean",
                          "object"
                        ]
                      },
                      "valueType": {
                        "description": "Parameter data type: \"float\"/\"int\"/\"bool\" are scalars; \"object\" is any structured value (e.g. {r,g,b,a} color, {x,y} point) whose exact keys are shown by this param's `value`; \"other\" is an unsupported type.",
                        "enum": [
                          "float",
                          "int",
                          "bool",
                          "object",
                          "other"
                        ],
                        "type": "string"
                      }
                    },
                    "required": [
                      "paramIndex",
                      "displayName",
                      "valueType",
                      "controlType",
                      "canTimeVary",
                      "isTimeVarying"
                    ],
                    "type": "object"
                  },
                  "type": "array"
                }
              },
              "required": [
                "componentId",
                "componentPath",
                "matchName",
                "displayName",
                "params"
              ],
              "type": "object"
            },
            "type": "array"
          },
          "componentId": {
            "description": "Component id",
            "type": "integer"
          },
          "componentPath": {
            "description": "Full componentPath (root -> this node); wrap a top-level id as [id]",
            "items": {
              "description": "Component id step",
              "type": "integer"
            },
            "type": "array"
          },
          "compoundType": {
            "description": "Compound kind; present iff this node is a compound (absent on a leaf filter/LUT)",
            "enum": [
              "colorEffect",
              "clipBucket",
              "sequenceBucketColor",
              "effectsGroup",
              "colorAdjust",
              "colorStyle",
              "colorTexture",
              "unknown"
            ],
            "type": "string"
          },
          "displayName": {
            "description": "Human-readable name",
            "type": "string"
          },
          "exposureZones": {
            "description": "Color And Contrast shadow/highlight zones; present inside an Adjust, absent in a Style. Edit via editColorEffect's exposureZone* actions.",
            "items": {
              "properties": {
                "boundary": {
                  "description": "Zone threshold",
                  "type": "number"
                },
                "direction": {
                  "description": "Which side of midtones this zone affects",
                  "enum": [
                    "shadow",
                    "highlight"
                  ],
                  "type": "string"
                },
                "zone": {
                  "description": "Zone kind -- the same name shown in the Color And Contrast panel",
                  "enum": [
                    "Highlights",
                    "Lighter",
                    "Lightest",
                    "Shadows",
                    "Darker",
                    "Darkest"
                  ],
                  "type": "string"
                }
              },
              "required": [
                "zone",
                "direction",
                "boundary"
              ],
              "type": "object"
            },
            "type": "array"
          },
          "groupMemberNodeIds": {
            "description": "nodeIds of every clip in the group; effectsGroup only",
            "items": {
              "description": "Member clip nodeId",
              "type": "integer"
            },
            "type": "array"
          },
          "groupName": {
            "description": "Group display name; effectsGroup only",
            "type": "string"
          },
          "hueZones": {
            "description": "Present on a Color Shift leaf: its hue zones (edited via editColorEffect's \"zone\" op)",
            "items": {
              "properties": {
                "hue": {
                  "description": "Hue in degrees, 0-360",
                  "type": "number"
                },
                "isModified": {
                  "description": "Whether this zone's curve has been tuned",
                  "type": "boolean"
                }
              },
              "required": [
                "hue",
                "isModified"
              ],
              "type": "object"
            },
            "type": "array"
          },
          "matchName": {
            "description": "Stable effect identifier",
            "type": "string"
          },
          "params": {
            "description": "This node's own parameters",
            "items": {
              "properties": {
                "canTimeVary": {
                  "description": "True if keyframes can be added",
                  "type": "boolean"
                },
                "controlType": {
                  "description": "UI control type",
                  "enum": [
                    "range",
                    "angle",
                    "checkbox",
                    "color",
                    "point",
                    "combo",
                    "button",
                    "other"
                  ],
                  "type": "string"
                },
                "displayName": {
                  "description": "Human-readable parameter name",
                  "type": "string"
                },
                "enumItems": {
                  "description": "Combo menu items (combo types only)",
                  "items": {
                    "description": "Item label",
                    "type": "string"
                  },
                  "type": "array"
                },
                "groupPath": {
                  "description": "Ordered list of group names enclosing this parameter (e.g. [\"Basic Correction\"] for Lumetri); absent when the parameter is at the top level",
                  "items": {
                    "description": "Group name",
                    "type": "string"
                  },
                  "type": "array"
                },
                "isTimeVarying": {
                  "description": "True if keyframes are currently set",
                  "type": "boolean"
                },
                "max": {
                  "description": "Maximum value (numeric types only)",
                  "type": "number"
                },
                "min": {
                  "description": "Minimum value (numeric types only)",
                  "type": "number"
                },
                "paramIndex": {
                  "description": "Zero-based parameter index within the component",
                  "type": "integer"
                },
                "value": {
                  "description": "One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType \"object\"); its keys depend on the specific parameter and are shown by that param's value in getEffectParams (e.g. {x, y} point, {r, g, b, a} color)",
                  "type": [
                    "number",
                    "boolean",
                    "object"
                  ]
                },
                "valueType": {
                  "description": "Parameter data type: \"float\"/\"int\"/\"bool\" are scalars; \"object\" is any structured value (e.g. {r,g,b,a} color, {x,y} point) whose exact keys are shown by this param's `value`; \"other\" is an unsupported type.",
                  "enum": [
                    "float",
                    "int",
                    "bool",
                    "object",
                    "other"
                  ],
                  "type": "string"
                }
              },
              "required": [
                "paramIndex",
                "displayName",
                "valueType",
                "controlType",
                "canTimeVary",
                "isTimeVarying"
              ],
              "type": "object"
            },
            "type": "array"
          }
        },
        "required": [
          "componentId",
          "componentPath",
          "matchName",
          "displayName",
          "params"
        ],
        "type": "object"
      }
    },
    "required": [
      "attached"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  }
}
```

</details>

[↑ Back to contents](#contents)

### getColorManagementSettings

**Get Color Management Settings**

> **In plain English:** Read-only. Reports the color management settings (Sequence Clip, Source Clip and sequence level) for clips, master clips or sequences, and shows which controls can be edited. Use it to check color setup before changing it with setColorManagementSettings.
>
> **Key inputs:** requests (each targeting a clip, master clip or sequence); agentProjectId.

**Official description:** Gets Sequence Clip, Source Clip, and Sequence-level color management for multiple targets, with per-control editability. A clip target returns its `clip` settings and its master clip's `masterClip` settings; a masterClip target returns `masterClip` only; a sequence target returns `sequence`. Requests fail independently. Use [`setColorManagementSettings`](#setcolormanagementsettings) to change settings.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `clip`, `color`, `sequence`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `requests` | `array<object>` | yes | Non-empty color management requests |
| `requests[].itemId` | `string` |  | Master clip project itemId; required for type "masterClip" |
| `requests[].nodeId` | `integer` |  | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure); required for type "clip" |
| `requests[].sequenceId` | `string` |  | Required for type "clip" or "sequence" |
| `requests[].type` | `"clip"` \| `"masterClip"` \| `"sequence"` | yes | "clip" returns clip and masterClip settings; "masterClip" returns masterClip settings only; "sequence" returns sequence settings |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `results` | `array<object>` | yes | Results in request order |
| `results[].clip` | `object` |  | Sequence Clip settings; type "clip" only |
| `results[].clip.colorManaged` | `boolean` | yes | True if the clip is color managed; rest omitted if not |
| `results[].clip.colorManagementBypassed` | `boolean` |  | True if the sequence bypasses color management |
| `results[].clip.inputColorSpace` | `string` |  | Clip input color space |
| `results[].clip.inputGamutCompression` | `object` |  |  |
| `results[].clip.inputGamutCompression.editable` | `boolean` | yes | True if the method is editable |
| `results[].clip.inputGamutCompression.method` | `string` | yes | Gamut compression algorithm |
| `results[].clip.inputGamutCompression.reason` | `string` |  | Reason when editable=false |
| `results[].clip.inputToneMapping` | `object` |  |  |
| `results[].clip.inputToneMapping.editable` | `boolean` | yes | True if the method is editable |
| `results[].clip.inputToneMapping.exposure` | `number` | yes | Exposure, in stops |
| `results[].clip.inputToneMapping.exposureEditable` | `boolean` | yes | True if Exposure is editable |
| `results[].clip.inputToneMapping.highlightSaturation` | `number` | yes | Highlight Saturation |
| `results[].clip.inputToneMapping.highlightSaturationEditable` | `boolean` | yes | True if Highlight Saturation is editable |
| `results[].clip.inputToneMapping.knee` | `number` | yes | Knee |
| `results[].clip.inputToneMapping.kneeEditable` | `boolean` | yes | True if Knee is editable |
| `results[].clip.inputToneMapping.method` | `string` | yes | Tone mapping algorithm |
| `results[].clip.inputToneMapping.reason` | `string` |  | Reason when editable=false |
| `results[].clip.workingColorSpace` | `string` |  | Sequence working color space |
| `results[].error` | `string` |  | Request failure reason |
| `results[].itemId` | `string` |  | Echoed itemId |
| `results[].masterClip` | `object` |  | Source Clip settings; type "clip" or "masterClip" |
| `results[].masterClip.canOverrideColorManagement` | `boolean` | yes | True if media color space / Input LUT can be overridden |
| `results[].masterClip.colorSpaceOverridden` | `boolean` | yes | True if the media color space is overridden |
| `results[].masterClip.inputLUT` | `object` | yes |  |
| `results[].masterClip.inputLUT.id` | `string` |  | Input LUT id |
| `results[].masterClip.inputLUT.name` | `string` |  | Input LUT name |
| `results[].masterClip.inputLUT.specified` | `boolean` | yes | True if an Input LUT is applied |
| `results[].masterClip.mediaColorSpace` | `string` | yes | Media's own color space |
| `results[].masterClip.overriddenColorSpace` | `string` |  | Overriding color space |
| `results[].masterClip.preserveRGB` | `boolean` | yes | Preserve RGB enabled |
| `results[].nodeId` | `integer` |  | Echoed nodeId |
| `results[].sequence` | `object` |  | Sequence-level settings; type "sequence" only |
| `results[].sequence.applyInverseToneMappingEnabled` | `boolean` | yes | Apply Inverse Tone Mapping enabled |
| `results[].sequence.colorManagementBypassed` | `boolean` | yes | True if color management bypassed; when true no field below applies |
| `results[].sequence.colorSetupPreset` | `string` | yes | Color Setup preset name; "Custom" if no built-in match |
| `results[].sequence.colorSpaceAwareEffects` | `string` | yes | Color Space Aware Effects: Enabled or Disabled |
| `results[].sequence.graphicsWhiteOverride` | `string` | yes | Graphics White Override (luminance description) |
| `results[].sequence.inputGamutCompressionEnabled` | `boolean` | yes | Input Gamut Compression enabled |
| `results[].sequence.inputToneMappingEnabled` | `boolean` | yes | Input Tone Mapping enabled |
| `results[].sequence.outputColorSpace` | `string` | yes | Output color space |
| `results[].sequence.outputGamutCompression` | `object` | yes |  |
| `results[].sequence.outputGamutCompression.editable` | `boolean` | yes | True if the method is editable |
| `results[].sequence.outputGamutCompression.method` | `string` | yes | Gamut compression algorithm |
| `results[].sequence.outputGamutCompression.reason` | `string` |  | Reason when editable=false |
| `results[].sequence.outputPeakLuminance` | `object` | yes |  |
| `results[].sequence.outputPeakLuminance.editable` | `boolean` | yes | True if peak luminance editable |
| `results[].sequence.outputPeakLuminance.reason` | `string` |  | Reason when editable=false |
| `results[].sequence.outputPeakLuminance.value` | `integer` |  | Peak luminance in nits; present when editable |
| `results[].sequence.outputToneMapping` | `object` | yes |  |
| `results[].sequence.outputToneMapping.editable` | `boolean` | yes | True if the method editable |
| `results[].sequence.outputToneMapping.highlightSaturation` | `number` | yes | Highlight Saturation |
| `results[].sequence.outputToneMapping.highlightSaturationEditable` | `boolean` | yes | True if Highlight Saturation editable |
| `results[].sequence.outputToneMapping.knee` | `number` | yes | Knee |
| `results[].sequence.outputToneMapping.kneeEditable` | `boolean` | yes | True if Knee editable |
| `results[].sequence.outputToneMapping.method` | `string` | yes | Tone mapping method |
| `results[].sequence.outputToneMapping.reason` | `string` |  | Reason when editable=false |
| `results[].sequence.workingColorSpace` | `string` | yes | Working color space |
| `results[].sequenceId` | `string` |  | Echoed sequenceId |
| `results[].type` | `string` |  | Echoed target type |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getColorManagementSettings",
  "title": "Get Color Management Settings",
  "description": "Gets Sequence Clip, Source Clip, and Sequence-level color management for multiple targets, with per-control editability. A clip target returns its `clip` settings and its master clip's `masterClip` settings; a masterClip target returns `masterClip` only; a sequence target returns `sequence`. Requests fail independently. Use setColorManagementSettings to change settings.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "requests": {
        "description": "Non-empty color management requests",
        "items": {
          "properties": {
            "itemId": {
              "description": "Master clip project itemId; required for type \"masterClip\"",
              "type": "string"
            },
            "nodeId": {
              "description": "Track-item nodeId from getSequenceStructure; required for type \"clip\"",
              "type": "integer"
            },
            "sequenceId": {
              "description": "Required for type \"clip\" or \"sequence\"",
              "type": "string"
            },
            "type": {
              "description": "\"clip\" returns clip and masterClip settings; \"masterClip\" returns masterClip settings only; \"sequence\" returns sequence settings",
              "enum": [
                "clip",
                "masterClip",
                "sequence"
              ],
              "type": "string"
            }
          },
          "required": [
            "type"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "requests"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "results": {
        "description": "Results in request order",
        "items": {
          "properties": {
            "clip": {
              "description": "Sequence Clip settings; type \"clip\" only",
              "properties": {
                "colorManaged": {
                  "description": "True if the clip is color managed; rest omitted if not",
                  "type": "boolean"
                },
                "colorManagementBypassed": {
                  "description": "True if the sequence bypasses color management",
                  "type": "boolean"
                },
                "inputColorSpace": {
                  "description": "Clip input color space",
                  "type": "string"
                },
                "inputGamutCompression": {
                  "properties": {
                    "editable": {
                      "description": "True if the method is editable",
                      "type": "boolean"
                    },
                    "method": {
                      "description": "Gamut compression algorithm",
                      "type": "string"
                    },
                    "reason": {
                      "description": "Reason when editable=false",
                      "type": "string"
                    }
                  },
                  "required": [
                    "method",
                    "editable"
                  ],
                  "type": "object"
                },
                "inputToneMapping": {
                  "properties": {
                    "editable": {
                      "description": "True if the method is editable",
                      "type": "boolean"
                    },
                    "exposure": {
                      "description": "Exposure, in stops",
                      "type": "number"
                    },
                    "exposureEditable": {
                      "description": "True if Exposure is editable",
                      "type": "boolean"
                    },
                    "highlightSaturation": {
                      "description": "Highlight Saturation",
                      "type": "number"
                    },
                    "highlightSaturationEditable": {
                      "description": "True if Highlight Saturation is editable",
                      "type": "boolean"
                    },
                    "knee": {
                      "description": "Knee",
                      "type": "number"
                    },
                    "kneeEditable": {
                      "description": "True if Knee is editable",
                      "type": "boolean"
                    },
                    "method": {
                      "description": "Tone mapping algorithm",
                      "type": "string"
                    },
                    "reason": {
                      "description": "Reason when editable=false",
                      "type": "string"
                    }
                  },
                  "required": [
                    "method",
                    "exposure",
                    "highlightSaturation",
                    "knee",
                    "editable",
                    "exposureEditable",
                    "highlightSaturationEditable",
                    "kneeEditable"
                  ],
                  "type": "object"
                },
                "workingColorSpace": {
                  "description": "Sequence working color space",
                  "type": "string"
                }
              },
              "required": [
                "colorManaged"
              ],
              "type": "object"
            },
            "error": {
              "description": "Request failure reason",
              "type": "string"
            },
            "itemId": {
              "description": "Echoed itemId",
              "type": "string"
            },
            "masterClip": {
              "description": "Source Clip settings; type \"clip\" or \"masterClip\"",
              "properties": {
                "canOverrideColorManagement": {
                  "description": "True if media color space / Input LUT can be overridden",
                  "type": "boolean"
                },
                "colorSpaceOverridden": {
                  "description": "True if the media color space is overridden",
                  "type": "boolean"
                },
                "inputLUT": {
                  "properties": {
                    "id": {
                      "description": "Input LUT id",
                      "type": "string"
                    },
                    "name": {
                      "description": "Input LUT name",
                      "type": "string"
                    },
                    "specified": {
                      "description": "True if an Input LUT is applied",
                      "type": "boolean"
                    }
                  },
                  "required": [
                    "specified"
                  ],
                  "type": "object"
                },
                "mediaColorSpace": {
                  "description": "Media's own color space",
                  "type": "string"
                },
                "overriddenColorSpace": {
                  "description": "Overriding color space",
                  "type": "string"
                },
                "preserveRGB": {
                  "description": "Preserve RGB enabled",
                  "type": "boolean"
                }
              },
              "required": [
                "canOverrideColorManagement",
                "mediaColorSpace",
                "colorSpaceOverridden",
                "preserveRGB",
                "inputLUT"
              ],
              "type": "object"
            },
            "nodeId": {
              "description": "Echoed nodeId",
              "type": "integer"
            },
            "sequence": {
              "description": "Sequence-level settings; type \"sequence\" only",
              "properties": {
                "applyInverseToneMappingEnabled": {
                  "description": "Apply Inverse Tone Mapping enabled",
                  "type": "boolean"
                },
                "colorManagementBypassed": {
                  "description": "True if color management bypassed; when true no field below applies",
                  "type": "boolean"
                },
                "colorSetupPreset": {
                  "description": "Color Setup preset name; \"Custom\" if no built-in match",
                  "type": "string"
                },
                "colorSpaceAwareEffects": {
                  "description": "Color Space Aware Effects: Enabled or Disabled",
                  "type": "string"
                },
                "graphicsWhiteOverride": {
                  "description": "Graphics White Override (luminance description)",
                  "type": "string"
                },
                "inputGamutCompressionEnabled": {
                  "description": "Input Gamut Compression enabled",
                  "type": "boolean"
                },
                "inputToneMappingEnabled": {
                  "description": "Input Tone Mapping enabled",
                  "type": "boolean"
                },
                "outputColorSpace": {
                  "description": "Output color space",
                  "type": "string"
                },
                "outputGamutCompression": {
                  "properties": {
                    "editable": {
                      "description": "True if the method is editable",
                      "type": "boolean"
                    },
                    "method": {
                      "description": "Gamut compression algorithm",
                      "type": "string"
                    },
                    "reason": {
                      "description": "Reason when editable=false",
                      "type": "string"
                    }
                  },
                  "required": [
                    "method",
                    "editable"
                  ],
                  "type": "object"
                },
                "outputPeakLuminance": {
                  "properties": {
                    "editable": {
                      "description": "True if peak luminance editable",
                      "type": "boolean"
                    },
                    "reason": {
                      "description": "Reason when editable=false",
                      "type": "string"
                    },
                    "value": {
                      "description": "Peak luminance in nits; present when editable",
                      "type": "integer"
                    }
                  },
                  "required": [
                    "editable"
                  ],
                  "type": "object"
                },
                "outputToneMapping": {
                  "properties": {
                    "editable": {
                      "description": "True if the method editable",
                      "type": "boolean"
                    },
                    "highlightSaturation": {
                      "description": "Highlight Saturation",
                      "type": "number"
                    },
                    "highlightSaturationEditable": {
                      "description": "True if Highlight Saturation editable",
                      "type": "boolean"
                    },
                    "knee": {
                      "description": "Knee",
                      "type": "number"
                    },
                    "kneeEditable": {
                      "description": "True if Knee editable",
                      "type": "boolean"
                    },
                    "method": {
                      "description": "Tone mapping method",
                      "type": "string"
                    },
                    "reason": {
                      "description": "Reason when editable=false",
                      "type": "string"
                    }
                  },
                  "required": [
                    "method",
                    "highlightSaturation",
                    "knee",
                    "editable",
                    "highlightSaturationEditable",
                    "kneeEditable"
                  ],
                  "type": "object"
                },
                "workingColorSpace": {
                  "description": "Working color space",
                  "type": "string"
                }
              },
              "required": [
                "colorSetupPreset",
                "colorManagementBypassed",
                "outputColorSpace",
                "outputPeakLuminance",
                "workingColorSpace",
                "inputToneMappingEnabled",
                "inputGamutCompressionEnabled",
                "applyInverseToneMappingEnabled",
                "outputToneMapping",
                "outputGamutCompression",
                "graphicsWhiteOverride",
                "colorSpaceAwareEffects"
              ],
              "type": "object"
            },
            "sequenceId": {
              "description": "Echoed sequenceId",
              "type": "string"
            },
            "type": {
              "description": "Echoed target type",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "results"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "clip",
      "color",
      "sequence",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getColorStyles

**Get Color Styles**

> **In plain English:** Read-only. Lists the style modules that can be placed inside a color style. Use it to find the exact name to pass to editColorEffect when adding a style.
>
> **Key inputs:** agentProjectId.

**Official description:** Lists style-module matchNames addable inside a Style (compoundType "colorStyle"); pass one as a Style child's `module` in [`editColorEffect`](#editcoloreffect)'s "add" op. Read-only.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `styleModules` | `array<string>` | yes | Style-module matchNames addable inside a Style |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getColorStyles",
  "title": "Get Color Styles",
  "description": "Lists style-module matchNames addable inside a Style (compoundType \"colorStyle\"); pass one as a Style child's `module` in editColorEffect's \"add\" op. Read-only.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "styleModules": {
        "description": "Style-module matchNames addable inside a Style",
        "items": {
          "description": "A style-module matchName; pass as a Style child's \"module\" in editColorEffect",
          "type": "string"
        },
        "type": "array"
      }
    },
    "required": [
      "styleModules"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  }
}
```

</details>

[↑ Back to contents](#contents)

### getEditingContext

**Get Editing Context**

> **In plain English:** Read-only. Reports what the editor is working on right now: the active sequence, the playhead and work-area marks, the clip loaded in the Source Monitor, selected clips in the timeline, which monitor was used last, and the project panel selection. Use it as the first call in an editing task so you know the current target. Returns an empty result if nothing is open.
>
> **Key inputs:** None. It takes no parameters.

**Official description:** Get the current editing context - what sequence, clip, and selection the user is working on right now - so agents can route work to the right target without first calling [`getOpenProjects`](#getopenprojects), [`getProjectItems`](#getprojectitems), or [`getSequenceStructure`](#getsequencestructure). Use it as the first call of an editing turn to orient. Regions (all optional; see output schema for fields): programMonitor (active sequence, playhead, work-area marks), sourceMonitor (clip or sequence loaded in the Source Monitor), timeline (active sequence plus selected track item nodeIds), activeMonitor ('program' or 'source' - which monitor the editor last touched; disambiguates which 'clip' or 'in point' the user means), and projectPanelSelection. Never errors on an empty state; an empty project returns {}.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `active`, `current`, `playhead`, `monitor`, `context`, `selection`, `premiere`

**Parameters:** none

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `activeMonitor` | `"program"` \| `"source"` |  | Which monitor the editor most recently interacted with |
| `programMonitor` | `object` |  | Sequence currently shown in the Program Monitor, with its playhead and work-area marks. Omitted from the response when no sequence is active. |
| `programMonitor.agentProjectId` | `string` | yes | agentProjectId of the project that owns the active sequence |
| `programMonitor.inPoint` | `object` |  | Sequence in-point (work area in); omitted when not set |
| `programMonitor.inPoint.seconds` | `number` | yes |  |
| `programMonitor.name` | `string` | yes | Sequence display name |
| `programMonitor.outPoint` | `object` |  | Sequence out-point (work area out); omitted when not set |
| `programMonitor.outPoint.seconds` | `number` | yes |  |
| `programMonitor.playheadSeconds` | `object` | yes | Program Monitor playhead |
| `programMonitor.playheadSeconds.seconds` | `number` | yes |  |
| `programMonitor.sequenceId` | `string` | yes | Active sequence id; usable by all sequence tools |
| `projectPanelSelection` | `array<object>` |  | Items currently selected in the Project panel; omitted when no selection |
| `projectPanelSelection[].agentProjectId` | `string` | yes | Owning project's agentProjectId |
| `projectPanelSelection[].itemId` | `string` | yes | Project item id |
| `sourceMonitor` | `object` |  | Clip or sequence loaded in the Source Monitor, with its playhead and source in/out marks. Omitted from the response when the Source Monitor is empty. |
| `sourceMonitor.agentProjectId` | `string` | yes | agentProjectId of the project that owns the loaded item |
| `sourceMonitor.inPoint` | `object` |  | Source in-point mark; omitted when not set |
| `sourceMonitor.inPoint.seconds` | `number` | yes |  |
| `sourceMonitor.itemId` | `string` | yes | Project item id of the loaded clip or sequence |
| `sourceMonitor.kind` | `"clip"` \| `"sequence"` | yes | Kind of item loaded: clip for a regular media clip, sequence for a nested sequence |
| `sourceMonitor.name` | `string` | yes | Display name of the loaded item |
| `sourceMonitor.outPoint` | `object` |  | Source out-point mark; omitted when not set |
| `sourceMonitor.outPoint.seconds` | `number` | yes |  |
| `sourceMonitor.playheadSeconds` | `object` | yes | Source Monitor playhead |
| `sourceMonitor.playheadSeconds.seconds` | `number` | yes |  |
| `timeline` | `object` |  | Active Timeline edit surface (same sequence as programMonitor) with the current track item selection. Omitted from the response when no sequence is active. |
| `timeline.agentProjectId` | `string` | yes | agentProjectId of the project that owns the active sequence |
| `timeline.name` | `string` | yes | Sequence display name |
| `timeline.selection` | `array<integer>` | yes | nodeIds of track items currently selected in the Timeline; empty when nothing is selected |
| `timeline.sequenceId` | `string` | yes | Active sequence id; usable by all sequence tools |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getEditingContext",
  "title": "Get Editing Context",
  "description": "Get the current editing context - what sequence, clip, and selection the user is working on right now - so agents can route work to the right target without first calling getOpenProjects, getProjectItems, or getSequenceStructure. Use it as the first call of an editing turn to orient. Regions (all optional; see output schema for fields): programMonitor (active sequence, playhead, work-area marks), sourceMonitor (clip or sequence loaded in the Source Monitor), timeline (active sequence plus selected track item nodeIds), activeMonitor ('program' or 'source' - which monitor the editor last touched; disambiguates which 'clip' or 'in point' the user means), and projectPanelSelection. Never errors on an empty state; an empty project returns {}.",
  "inputSchema": {
    "properties": {},
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "activeMonitor": {
        "description": "Which monitor the editor most recently interacted with",
        "enum": [
          "program",
          "source"
        ],
        "type": "string"
      },
      "programMonitor": {
        "description": "Sequence currently shown in the Program Monitor, with its playhead and work-area marks. Omitted from the response when no sequence is active.",
        "properties": {
          "agentProjectId": {
            "description": "agentProjectId of the project that owns the active sequence",
            "type": "string"
          },
          "inPoint": {
            "description": "Sequence in-point (work area in); omitted when not set",
            "properties": {
              "seconds": {
                "type": "number"
              }
            },
            "required": [
              "seconds"
            ],
            "type": "object"
          },
          "name": {
            "description": "Sequence display name",
            "type": "string"
          },
          "outPoint": {
            "description": "Sequence out-point (work area out); omitted when not set",
            "properties": {
              "seconds": {
                "type": "number"
              }
            },
            "required": [
              "seconds"
            ],
            "type": "object"
          },
          "playheadSeconds": {
            "description": "Program Monitor playhead",
            "properties": {
              "seconds": {
                "type": "number"
              }
            },
            "required": [
              "seconds"
            ],
            "type": "object"
          },
          "sequenceId": {
            "description": "Active sequence id; usable by all sequence tools",
            "type": "string"
          }
        },
        "required": [
          "agentProjectId",
          "sequenceId",
          "name",
          "playheadSeconds"
        ],
        "type": "object"
      },
      "projectPanelSelection": {
        "description": "Items currently selected in the Project panel; omitted when no selection",
        "items": {
          "properties": {
            "agentProjectId": {
              "description": "Owning project's agentProjectId",
              "type": "string"
            },
            "itemId": {
              "description": "Project item id",
              "type": "string"
            }
          },
          "required": [
            "agentProjectId",
            "itemId"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "sourceMonitor": {
        "description": "Clip or sequence loaded in the Source Monitor, with its playhead and source in/out marks. Omitted from the response when the Source Monitor is empty.",
        "properties": {
          "agentProjectId": {
            "description": "agentProjectId of the project that owns the loaded item",
            "type": "string"
          },
          "inPoint": {
            "description": "Source in-point mark; omitted when not set",
            "properties": {
              "seconds": {
                "type": "number"
              }
            },
            "required": [
              "seconds"
            ],
            "type": "object"
          },
          "itemId": {
            "description": "Project item id of the loaded clip or sequence",
            "type": "string"
          },
          "kind": {
            "description": "Kind of item loaded: clip for a regular media clip, sequence for a nested sequence",
            "enum": [
              "clip",
              "sequence"
            ],
            "type": "string"
          },
          "name": {
            "description": "Display name of the loaded item",
            "type": "string"
          },
          "outPoint": {
            "description": "Source out-point mark; omitted when not set",
            "properties": {
              "seconds": {
                "type": "number"
              }
            },
            "required": [
              "seconds"
            ],
            "type": "object"
          },
          "playheadSeconds": {
            "description": "Source Monitor playhead",
            "properties": {
              "seconds": {
                "type": "number"
              }
            },
            "required": [
              "seconds"
            ],
            "type": "object"
          }
        },
        "required": [
          "agentProjectId",
          "itemId",
          "kind",
          "name",
          "playheadSeconds"
        ],
        "type": "object"
      },
      "timeline": {
        "description": "Active Timeline edit surface (same sequence as programMonitor) with the current track item selection. Omitted from the response when no sequence is active.",
        "properties": {
          "agentProjectId": {
            "description": "agentProjectId of the project that owns the active sequence",
            "type": "string"
          },
          "name": {
            "description": "Sequence display name",
            "type": "string"
          },
          "selection": {
            "description": "nodeIds of track items currently selected in the Timeline; empty when nothing is selected",
            "items": {
              "description": "Track item nodeId",
              "type": "integer"
            },
            "type": "array"
          },
          "sequenceId": {
            "description": "Active sequence id; usable by all sequence tools",
            "type": "string"
          }
        },
        "required": [
          "agentProjectId",
          "sequenceId",
          "name",
          "selection"
        ],
        "type": "object"
      }
    },
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "active",
      "current",
      "playhead",
      "monitor",
      "context",
      "selection",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getEffectParams

**Get Effect Parameters**

> **In plain English:** Read-only. Returns the parameter names, metadata and current values for specific effects. Use it to read what an effect is set to, and the paramIndex values you need before changing anything with setEffectParameters.
>
> **Key inputs:** componentIds (from getAppliedEffects); sequenceId and nodeId for a timeline clip, or itemId for a master clip; agentProjectId.

**Official description:** Returns parameter metadata and start values for the specified effect components. Supply componentIds from [`getAppliedEffects`](#getappliedeffects), plus a target: timeline clip (agentProjectId + sequenceId + nodeId) or master clip (agentProjectId + itemId). Use each param's paramIndex with [`setEffectParameters`](#seteffectparameters) to write values.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `read`, `keyframe`, `parameter`, `effect`, `premiere`

*Input constraint:* Exactly one of: [sequenceId, nodeId] or [itemId].

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Project id from [`getOpenProjects`](#getopenprojects) |
| `componentIds` | `array<integer>` | yes | componentIds from [`getAppliedEffects`](#getappliedeffects) |
| `itemId` | `string` |  | Project item id for master clip target |
| `nodeId` | `integer` |  | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure) (requires sequenceId) |
| `sequenceId` | `string` |  | Sequence id for timeline clip target (requires nodeId) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `components` | `array<object>` | yes | Requested components |
| `components[].childComponents` | `array<object>` |  | Nested components owned by this compound component |
| `components[].childComponents[].componentId` | `integer` | yes | Nested component ID |
| `components[].childComponents[].compoundType` | `string` |  | Compound component type |
| `components[].childComponents[].displayName` | `string` |  | Human-readable nested effect name |
| `components[].childComponents[].matchName` | `string` |  | Stable nested effect identifier |
| `components[].childComponents[].params` | `array<object>` |  | Parameters for this nested component |
| `components[].childComponents[].params[].canTimeVary` | `boolean` | yes | True if keyframes can be added |
| `components[].childComponents[].params[].controlType` | `"range"` \| `"angle"` \| `"checkbox"` \| `"color"` \| `"point"` \| `"combo"` \| `"button"` \| `"other"` | yes | UI control type |
| `components[].childComponents[].params[].displayName` | `string` | yes | Human-readable parameter name |
| `components[].childComponents[].params[].enumItems` | `array<string>` |  | Combo menu items (combo types only) |
| `components[].childComponents[].params[].groupPath` | `array<string>` |  | Ordered list of group names enclosing this parameter (e.g. ["Basic Correction"] for Lumetri); absent when the parameter is at the top level |
| `components[].childComponents[].params[].isTimeVarying` | `boolean` | yes | True if keyframes are currently set |
| `components[].childComponents[].params[].max` | `number` |  | Maximum value (numeric types only) |
| `components[].childComponents[].params[].min` | `number` |  | Minimum value (numeric types only) |
| `components[].childComponents[].params[].paramIndex` | `integer` | yes | Zero-based parameter index within the component |
| `components[].childComponents[].params[].value` | `number \| boolean \| object` |  | One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType "object"); its keys depend on the specific parameter and are shown by that param's value in [`getEffectParams`](#geteffectparams) (e.g. {x, y} point, {r, g, b, a} color) |
| `components[].childComponents[].params[].valueType` | `"float"` \| `"int"` \| `"bool"` \| `"object"` \| `"other"` | yes | Parameter data type: "float"/"int"/"bool" are scalars; "object" is any structured value (e.g. {r,g,b,a} color, {x,y} point) whose exact keys are shown by this param's `value`; "other" is an unsupported type. |
| `components[].componentId` | `integer` | yes | Component ID |
| `components[].compoundType` | `string` |  | Compound component type |
| `components[].displayName` | `string` |  | Human-readable effect name |
| `components[].error` | `string` |  | Error message if this component could not be read |
| `components[].matchName` | `string` |  | Stable effect identifier |
| `components[].params` | `array<object>` |  | Parameters for this component |
| `components[].params[].canTimeVary` | `boolean` | yes | True if keyframes can be added |
| `components[].params[].controlType` | `"range"` \| `"angle"` \| `"checkbox"` \| `"color"` \| `"point"` \| `"combo"` \| `"button"` \| `"other"` | yes | UI control type |
| `components[].params[].displayName` | `string` | yes | Human-readable parameter name |
| `components[].params[].enumItems` | `array<string>` |  | Combo menu items (combo types only) |
| `components[].params[].groupPath` | `array<string>` |  | Ordered list of group names enclosing this parameter (e.g. ["Basic Correction"] for Lumetri); absent when the parameter is at the top level |
| `components[].params[].isTimeVarying` | `boolean` | yes | True if keyframes are currently set |
| `components[].params[].max` | `number` |  | Maximum value (numeric types only) |
| `components[].params[].min` | `number` |  | Minimum value (numeric types only) |
| `components[].params[].paramIndex` | `integer` | yes | Zero-based parameter index within the component |
| `components[].params[].value` | `number \| boolean \| object` |  | One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType "object"); its keys depend on the specific parameter and are shown by that param's value in [`getEffectParams`](#geteffectparams) (e.g. {x, y} point, {r, g, b, a} color) |
| `components[].params[].valueType` | `"float"` \| `"int"` \| `"bool"` \| `"object"` \| `"other"` | yes | Parameter data type: "float"/"int"/"bool" are scalars; "object" is any structured value (e.g. {r,g,b,a} color, {x,y} point) whose exact keys are shown by this param's `value`; "other" is an unsupported type. |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getEffectParams",
  "title": "Get Effect Parameters",
  "description": "Returns parameter metadata and start values for the specified effect components. Supply componentIds from getAppliedEffects, plus a target: timeline clip (agentProjectId + sequenceId + nodeId) or master clip (agentProjectId + itemId). Use each param's paramIndex with setEffectParameters to write values.",
  "inputSchema": {
    "description": "Exactly one of: [sequenceId, nodeId] or [itemId].",
    "properties": {
      "agentProjectId": {
        "description": "Project id from getOpenProjects",
        "type": "string"
      },
      "componentIds": {
        "description": "componentIds from getAppliedEffects",
        "items": {
          "description": "Component ID",
          "type": "integer"
        },
        "type": "array"
      },
      "itemId": {
        "description": "Project item id for master clip target",
        "type": "string"
      },
      "nodeId": {
        "description": "Track-item nodeId from getSequenceStructure (requires sequenceId)",
        "type": "integer"
      },
      "sequenceId": {
        "description": "Sequence id for timeline clip target (requires nodeId)",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "componentIds"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "components": {
        "description": "Requested components",
        "items": {
          "properties": {
            "childComponents": {
              "description": "Nested components owned by this compound component",
              "items": {
                "properties": {
                  "componentId": {
                    "description": "Nested component ID",
                    "type": "integer"
                  },
                  "compoundType": {
                    "description": "Compound component type",
                    "type": "string"
                  },
                  "displayName": {
                    "description": "Human-readable nested effect name",
                    "type": "string"
                  },
                  "matchName": {
                    "description": "Stable nested effect identifier",
                    "type": "string"
                  },
                  "params": {
                    "description": "Parameters for this nested component",
                    "items": {
                      "properties": {
                        "canTimeVary": {
                          "description": "True if keyframes can be added",
                          "type": "boolean"
                        },
                        "controlType": {
                          "description": "UI control type",
                          "enum": [
                            "range",
                            "angle",
                            "checkbox",
                            "color",
                            "point",
                            "combo",
                            "button",
                            "other"
                          ],
                          "type": "string"
                        },
                        "displayName": {
                          "description": "Human-readable parameter name",
                          "type": "string"
                        },
                        "enumItems": {
                          "description": "Combo menu items (combo types only)",
                          "items": {
                            "description": "Item label",
                            "type": "string"
                          },
                          "type": "array"
                        },
                        "groupPath": {
                          "description": "Ordered list of group names enclosing this parameter (e.g. [\"Basic Correction\"] for Lumetri); absent when the parameter is at the top level",
                          "items": {
                            "description": "Group name",
                            "type": "string"
                          },
                          "type": "array"
                        },
                        "isTimeVarying": {
                          "description": "True if keyframes are currently set",
                          "type": "boolean"
                        },
                        "max": {
                          "description": "Maximum value (numeric types only)",
                          "type": "number"
                        },
                        "min": {
                          "description": "Minimum value (numeric types only)",
                          "type": "number"
                        },
                        "paramIndex": {
                          "description": "Zero-based parameter index within the component",
                          "type": "integer"
                        },
                        "value": {
                          "description": "One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType \"object\"); its keys depend on the specific parameter and are shown by that param's value in getEffectParams (e.g. {x, y} point, {r, g, b, a} color)",
                          "type": [
                            "number",
                            "boolean",
                            "object"
                          ]
                        },
                        "valueType": {
                          "description": "Parameter data type: \"float\"/\"int\"/\"bool\" are scalars; \"object\" is any structured value (e.g. {r,g,b,a} color, {x,y} point) whose exact keys are shown by this param's `value`; \"other\" is an unsupported type.",
                          "enum": [
                            "float",
                            "int",
                            "bool",
                            "object",
                            "other"
                          ],
                          "type": "string"
                        }
                      },
                      "required": [
                        "paramIndex",
                        "displayName",
                        "valueType",
                        "controlType",
                        "canTimeVary",
                        "isTimeVarying"
                      ],
                      "type": "object"
                    },
                    "type": "array"
                  }
                },
                "required": [
                  "componentId"
                ],
                "type": "object"
              },
              "type": "array"
            },
            "componentId": {
              "description": "Component ID",
              "type": "integer"
            },
            "compoundType": {
              "description": "Compound component type",
              "type": "string"
            },
            "displayName": {
              "description": "Human-readable effect name",
              "type": "string"
            },
            "error": {
              "description": "Error message if this component could not be read",
              "type": "string"
            },
            "matchName": {
              "description": "Stable effect identifier",
              "type": "string"
            },
            "params": {
              "description": "Parameters for this component",
              "items": {
                "properties": {
                  "canTimeVary": {
                    "description": "True if keyframes can be added",
                    "type": "boolean"
                  },
                  "controlType": {
                    "description": "UI control type",
                    "enum": [
                      "range",
                      "angle",
                      "checkbox",
                      "color",
                      "point",
                      "combo",
                      "button",
                      "other"
                    ],
                    "type": "string"
                  },
                  "displayName": {
                    "description": "Human-readable parameter name",
                    "type": "string"
                  },
                  "enumItems": {
                    "description": "Combo menu items (combo types only)",
                    "items": {
                      "description": "Item label",
                      "type": "string"
                    },
                    "type": "array"
                  },
                  "groupPath": {
                    "description": "Ordered list of group names enclosing this parameter (e.g. [\"Basic Correction\"] for Lumetri); absent when the parameter is at the top level",
                    "items": {
                      "description": "Group name",
                      "type": "string"
                    },
                    "type": "array"
                  },
                  "isTimeVarying": {
                    "description": "True if keyframes are currently set",
                    "type": "boolean"
                  },
                  "max": {
                    "description": "Maximum value (numeric types only)",
                    "type": "number"
                  },
                  "min": {
                    "description": "Minimum value (numeric types only)",
                    "type": "number"
                  },
                  "paramIndex": {
                    "description": "Zero-based parameter index within the component",
                    "type": "integer"
                  },
                  "value": {
                    "description": "One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType \"object\"); its keys depend on the specific parameter and are shown by that param's value in getEffectParams (e.g. {x, y} point, {r, g, b, a} color)",
                    "type": [
                      "number",
                      "boolean",
                      "object"
                    ]
                  },
                  "valueType": {
                    "description": "Parameter data type: \"float\"/\"int\"/\"bool\" are scalars; \"object\" is any structured value (e.g. {r,g,b,a} color, {x,y} point) whose exact keys are shown by this param's `value`; \"other\" is an unsupported type.",
                    "enum": [
                      "float",
                      "int",
                      "bool",
                      "object",
                      "other"
                    ],
                    "type": "string"
                  }
                },
                "required": [
                  "paramIndex",
                  "displayName",
                  "valueType",
                  "controlType",
                  "canTimeVary",
                  "isTimeVarying"
                ],
                "type": "object"
              },
              "type": "array"
            }
          },
          "required": [
            "componentId"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "components"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "read",
      "keyframe",
      "parameter",
      "effect",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getExportPresets

**Get Export Presets**

> **In plain English:** Read-only. Lists the encoder presets available for export, filtered by format, name or whether they are system or user presets. Use it to find a presetId to pass to exportMedia. HEVC and ingest-only presets are not included.
>
> **Key inputs:** format (for example h264 or quicktime); nameContains (for example prores); scope (system, user or all); limit and offset for paging.

**Official description:** Lists encoder presets for [`exportMedia`](#exportmedia), filtered server-side to stay token-efficient. Filters (all optional, combined with AND): format (substring of the format name, e.g. 'h264', 'quicktime'), nameContains (substring of the preset name; use for codecs such as 'prores'), scope ('system' | 'user' | 'all', default 'all'). Paginated via limit (default 50) and offset. Each returned presetId feeds directly into [`exportMedia`](#exportmedia)'s 'preset'. HEVC and ingest-only presets are excluded.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `preset`, `media`, `list`, `render`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `format` | `string` |  | Case-insensitive substring of the format/exporter name (e.g. 'h264', 'quicktime') |
| `limit` | `integer` |  | Max presets to return (default 50) |
| `nameContains` | `string` |  | Case-insensitive substring of the preset name (use for codecs such as 'prores') |
| `offset` | `integer` |  | Number of matching presets to skip (default 0) |
| `scope` | `"system"` \| `"user"` \| `"all"` |  | 'system', 'user', or 'all' (default) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `hasMore` | `boolean` | yes | True if more presets remain past this page |
| `nextOffset` | `integer` |  | offset for the next page; present when hasMore |
| `presets` | `array<object>` |  | Matching presets for this page; omitted when no presets match |
| `presets[].format` | `string` |  | Format/exporter name (may be empty) |
| `presets[].name` | `string` |  | Preset display name (may be empty) |
| `presets[].presetId` | `string` | yes | Pass as [`exportMedia`](#exportmedia) 'preset' |
| `presets[].scope` | `string` | yes | 'system' or 'user' |
| `totalCount` | `integer` | yes | Total presets matching the filters |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getExportPresets",
  "title": "Get Export Presets",
  "description": "Lists encoder presets for exportMedia, filtered server-side to stay token-efficient. Filters (all optional, combined with AND): format (substring of the format name, e.g. 'h264', 'quicktime'), nameContains (substring of the preset name; use for codecs such as 'prores'), scope ('system' | 'user' | 'all', default 'all'). Paginated via limit (default 50) and offset. Each returned presetId feeds directly into exportMedia's 'preset'. HEVC and ingest-only presets are excluded.",
  "inputSchema": {
    "properties": {
      "format": {
        "description": "Case-insensitive substring of the format/exporter name (e.g. 'h264', 'quicktime')",
        "type": "string"
      },
      "limit": {
        "description": "Max presets to return (default 50)",
        "type": "integer"
      },
      "nameContains": {
        "description": "Case-insensitive substring of the preset name (use for codecs such as 'prores')",
        "type": "string"
      },
      "offset": {
        "description": "Number of matching presets to skip (default 0)",
        "type": "integer"
      },
      "scope": {
        "description": "'system', 'user', or 'all' (default)",
        "enum": [
          "system",
          "user",
          "all"
        ],
        "type": "string"
      }
    },
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "hasMore": {
        "description": "True if more presets remain past this page",
        "type": "boolean"
      },
      "nextOffset": {
        "description": "offset for the next page; present when hasMore",
        "type": "integer"
      },
      "presets": {
        "description": "Matching presets for this page; omitted when no presets match",
        "items": {
          "properties": {
            "format": {
              "description": "Format/exporter name (may be empty)",
              "type": "string"
            },
            "name": {
              "description": "Preset display name (may be empty)",
              "type": "string"
            },
            "presetId": {
              "description": "Pass as exportMedia 'preset'",
              "type": "string"
            },
            "scope": {
              "description": "'system' or 'user'",
              "type": "string"
            }
          },
          "required": [
            "scope",
            "presetId"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "totalCount": {
        "description": "Total presets matching the filters",
        "type": "integer"
      }
    },
    "required": [
      "totalCount",
      "hasMore"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "preset",
      "media",
      "list",
      "render",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getGraphicsProperties

**Get Graphics Properties**

> **In plain English:** Read-only. Reads the text layers of native Premiere graphics on a sequence, along with the component IDs and values needed to edit them. Motion Graphics Templates are not supported. Use it to see the current text in a graphic before changing it.
>
> **Key inputs:** sequenceId; nodeIds (graphic clips from getSequenceStructure); agentProjectId.

**Official description:** Read the text layers of native Premiere graphics by nodeId, with the componentId and params values needed to edit them. Pass [`getSequenceStructure`](#getsequencestructure) items with type graphic. Motion Graphics Templates are not supported.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `read`, `visual`, `text`, `properties`, `sequence`, `premiere`

**_meta:** `{"valueCategory": "Read / Inspect"}`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `nodeIds` | `array<integer>` | yes | One or more track-item nodeIds |
| `sequenceId` | `string` | yes | Project item id of the sequence |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items that failed |
| `results` | `array<object>` | yes | Per-nodeId results in request order |
| `results[].cameraIndex` | `integer` |  | Selected camera slot for multicam video clips |
| `results[].duration` | `object` |  | Duration |
| `results[].duration.seconds` | `number` | yes |  |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].errorCode` | `"graphic_not_found"` \| `"not_a_graphic"` \| `"decode_failed"` \| `"internal_error"` |  | Error code when status is error |
| `results[].layers` | `array<object>` |  | Supported native graphic layers; this version returns text layers only |
| `results[].layers[].componentId` | `integer` | yes | Layer componentId; stable for the graphic's lifetime |
| `results[].layers[].params` | `object` | yes | Current text, style and layout values at the graphic's first visible frame |
| `results[].layers[].params.layout` | `object` |  |  |
| `results[].layers[].params.layout.box` | `object` |  | Paragraph box size in pixels; present for paragraph text only |
| `results[].layers[].params.layout.box.height` | `number` | yes | Height |
| `results[].layers[].params.layout.box.width` | `number` | yes | Width |
| `results[].layers[].params.layout.horizontalAlignment` | `"left"` \| `"center"` \| `"right"` |  | Horizontal paragraph alignment; omitted for other alignments |
| `results[].layers[].params.layout.position` | `object` |  | Layer position; x and y normalized from 0 through 1 |
| `results[].layers[].params.layout.position.x` | `number` | yes | Horizontal |
| `results[].layers[].params.layout.position.y` | `number` | yes | Vertical |
| `results[].layers[].params.layout.verticalAlignment` | `"top"` \| `"center"` \| `"bottom"` |  | Vertical text alignment |
| `results[].layers[].params.style` | `object` |  | Character style; a value that varies across characters is omitted |
| `results[].layers[].params.style.bold` | `boolean` |  | Faux bold |
| `results[].layers[].params.style.fill` | `object` |  |  |
| `results[].layers[].params.style.fill.color` | `string` |  | Solid fill color, #RRGGBB |
| `results[].layers[].params.style.fill.visible` | `boolean` |  | Whether the text fill is visible |
| `results[].layers[].params.style.font` | `string` |  | Native font name |
| `results[].layers[].params.style.fontSize` | `number` |  | Font size in points, from 1 through 1600 |
| `results[].layers[].params.style.italic` | `boolean` |  | Faux italic |
| `results[].layers[].params.text` | `string` |  | Text layer content |
| `results[].layers[].state` | `object` | yes | Read-only layer conditions |
| `results[].layers[].state.hasMixedStyles` | `boolean` | yes | Character styles vary within the layer |
| `results[].layers[].state.positionTimeVarying` | `boolean` | yes | Position is keyframed |
| `results[].layers[].state.textTimeVarying` | `boolean` | yes | Text is keyframed |
| `results[].layers[].textType` | `"point"` \| `"paragraph"` | yes | point or paragraph text |
| `results[].layers[].type` | `"text"` \| `"verticalText"` | yes | Text layer writing direction |
| `results[].nodeId` | `integer` |  | Stable runtime id; use to reference this item in other operations |
| `results[].sourceGraphic` | `boolean` |  | Shares its layers with other track items; can be read but not changed |
| `results[].startTime` | `object` |  | Timeline start |
| `results[].startTime.seconds` | `number` | yes |  |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `results[].trackIndex` | `integer` |  | Track index |
| `successCount` | `integer` | yes | Number of items processed successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getGraphicsProperties",
  "title": "Get Graphics Properties",
  "description": "Read the text layers of native Premiere graphics by nodeId, with the componentId and params values needed to edit them. Pass getSequenceStructure items with type graphic. Motion Graphics Templates are not supported.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "nodeIds": {
        "description": "One or more track-item nodeIds",
        "items": {
          "description": "Stable runtime id of a track item",
          "type": "integer"
        },
        "type": "array"
      },
      "sequenceId": {
        "description": "Project item id of the sequence",
        "type": "string"
      }
    },
    "required": [
      "sequenceId",
      "nodeIds",
      "agentProjectId"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-nodeId results in request order",
        "items": {
          "properties": {
            "cameraIndex": {
              "description": "Selected camera slot for multicam video clips",
              "type": "integer"
            },
            "duration": {
              "description": "Duration",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "errorCode": {
              "description": "Error code when status is error",
              "enum": [
                "graphic_not_found",
                "not_a_graphic",
                "decode_failed",
                "internal_error"
              ],
              "type": "string"
            },
            "layers": {
              "description": "Supported native graphic layers; this version returns text layers only",
              "items": {
                "properties": {
                  "componentId": {
                    "description": "Layer componentId; stable for the graphic's lifetime",
                    "type": "integer"
                  },
                  "params": {
                    "description": "Current text, style and layout values at the graphic's first visible frame",
                    "properties": {
                      "layout": {
                        "properties": {
                          "box": {
                            "description": "Paragraph box size in pixels; present for paragraph text only",
                            "properties": {
                              "height": {
                                "description": "Height",
                                "type": "number"
                              },
                              "width": {
                                "description": "Width",
                                "type": "number"
                              }
                            },
                            "required": [
                              "width",
                              "height"
                            ],
                            "type": "object"
                          },
                          "horizontalAlignment": {
                            "description": "Horizontal paragraph alignment; omitted for other alignments",
                            "enum": [
                              "left",
                              "center",
                              "right"
                            ],
                            "type": "string"
                          },
                          "position": {
                            "description": "Layer position; x and y normalized from 0 through 1",
                            "properties": {
                              "x": {
                                "description": "Horizontal",
                                "type": "number"
                              },
                              "y": {
                                "description": "Vertical",
                                "type": "number"
                              }
                            },
                            "required": [
                              "x",
                              "y"
                            ],
                            "type": "object"
                          },
                          "verticalAlignment": {
                            "description": "Vertical text alignment",
                            "enum": [
                              "top",
                              "center",
                              "bottom"
                            ],
                            "type": "string"
                          }
                        },
                        "type": "object"
                      },
                      "style": {
                        "description": "Character style; a value that varies across characters is omitted",
                        "properties": {
                          "bold": {
                            "description": "Faux bold",
                            "type": "boolean"
                          },
                          "fill": {
                            "properties": {
                              "color": {
                                "description": "Solid fill color, #RRGGBB",
                                "type": "string"
                              },
                              "visible": {
                                "description": "Whether the text fill is visible",
                                "type": "boolean"
                              }
                            },
                            "type": "object"
                          },
                          "font": {
                            "description": "Native font name",
                            "type": "string"
                          },
                          "fontSize": {
                            "description": "Font size in points, from 1 through 1600",
                            "type": "number"
                          },
                          "italic": {
                            "description": "Faux italic",
                            "type": "boolean"
                          }
                        },
                        "type": "object"
                      },
                      "text": {
                        "description": "Text layer content",
                        "type": "string"
                      }
                    },
                    "type": "object"
                  },
                  "state": {
                    "description": "Read-only layer conditions",
                    "properties": {
                      "hasMixedStyles": {
                        "description": "Character styles vary within the layer",
                        "type": "boolean"
                      },
                      "positionTimeVarying": {
                        "description": "Position is keyframed",
                        "type": "boolean"
                      },
                      "textTimeVarying": {
                        "description": "Text is keyframed",
                        "type": "boolean"
                      }
                    },
                    "required": [
                      "hasMixedStyles",
                      "textTimeVarying",
                      "positionTimeVarying"
                    ],
                    "type": "object"
                  },
                  "textType": {
                    "description": "point or paragraph text",
                    "enum": [
                      "point",
                      "paragraph"
                    ],
                    "type": "string"
                  },
                  "type": {
                    "description": "Text layer writing direction",
                    "enum": [
                      "text",
                      "verticalText"
                    ],
                    "type": "string"
                  }
                },
                "required": [
                  "componentId",
                  "type",
                  "textType",
                  "params",
                  "state"
                ],
                "type": "object"
              },
              "type": "array"
            },
            "nodeId": {
              "description": "Stable runtime id; use to reference this item in other operations",
              "type": "integer"
            },
            "sourceGraphic": {
              "description": "Shares its layers with other track items; can be read but not changed",
              "type": "boolean"
            },
            "startTime": {
              "description": "Timeline start",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            },
            "trackIndex": {
              "description": "Track index",
              "type": "integer"
            }
          },
          "required": [
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items processed successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "read",
      "visual",
      "text",
      "properties",
      "sequence",
      "premiere"
    ],
    "valueCategory": "Read / Inspect"
  }
}
```

</details>

[↑ Back to contents](#contents)

### getInOutPoints

**Get In/Out Points**

> **In plain English:** Read-only. Reports the In and Out marks on clips and sequences, so you can check exactly where a piece of footage or a timeline starts and ends. Marks that were never set are left out of the result. Use it before editing or exporting when you need the exact range.
>
> **Key inputs:** agentProjectId (project id from getOpenProjects); itemIds (the clips or sequences to read)

**Official description:** Reads In/Out marks of clips and sequences. An unset mark is omitted.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `read`, `range`, `clip`, `sequence`, `premiere`

**_meta:** `{"valueCategory": "Read / Inspect"}`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `itemIds` | `array<string>` | yes | Items to read, in any order |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items that failed |
| `results` | `array<object>` | yes | Per-item results in request order |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].inPoint` | `object` |  | In point; omitted when unset |
| `results[].inPoint.seconds` | `number` | yes |  |
| `results[].itemId` | `string` | yes | Project item id, echoed from the request |
| `results[].outPoint` | `object` |  | Out point; omitted when unset |
| `results[].outPoint.seconds` | `number` | yes |  |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `results[].type` | `"clip"` \| `"sequence"` |  | Kind of item; absent on an error row |
| `successCount` | `integer` | yes | Number of items processed successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getInOutPoints",
  "title": "Get In/Out Points",
  "description": "Reads In/Out marks of clips and sequences. An unset mark is omitted.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "itemIds": {
        "description": "Items to read, in any order",
        "items": {
          "description": "Project item id of a clip or sequence",
          "type": "string"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "itemIds"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-item results in request order",
        "items": {
          "properties": {
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "inPoint": {
              "description": "In point; omitted when unset",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "itemId": {
              "description": "Project item id, echoed from the request",
              "type": "string"
            },
            "outPoint": {
              "description": "Out point; omitted when unset",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            },
            "type": {
              "description": "Kind of item; absent on an error row",
              "enum": [
                "clip",
                "sequence"
              ],
              "type": "string"
            }
          },
          "required": [
            "itemId",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items processed successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "read",
      "range",
      "clip",
      "sequence",
      "premiere"
    ],
    "valueCategory": "Read / Inspect"
  }
}
```

</details>

[↑ Back to contents](#contents)

### getMarkers

**Get Markers**

> **In plain English:** Read-only. Lists markers on a sequence (timeline markers) or on a clip (clip-level markers on the master clip), optionally filtered by marker type such as Comment, Chapter, ColorGrade, or WebLink. Results come back in pages. Use it to review notes, chapters, or to get marker IDs before changing them.
>
> **Key inputs:** itemId (sequence or clip); type (optional filter, e.g. Chapter); limit (markers per page, default 200); cursor (to fetch the next page)

**Official description:** Returns markers from a sequence or clip project item. For sequence items the sequence-level (timeline) markers are returned. For clip items the clip-level markers on the master clip are returned. Filter by type (Comment, Chapter, ColorGrade, Segmentation, WebLink, FLVCuePoint) or omit for all. Pagination: omit cursor on the first call; pass nextCursor back as cursor to fetch the next page without gaps or duplicates.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `read`, `marker`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `cursor` | `string` |  | Opaque continuation token from nextCursor; when present startTime is ignored |
| `itemId` | `string` | yes | Project item id of the sequence or clip; accepts sequenceId as alias |
| `limit` | `integer` |  | Max markers per page (default 200, 0 = count only) |
| `startTime` | `object` |  | Seek to this time on the first call; ignored when cursor is present (default 0) |
| `startTime.seconds` | `number` | yes |  |
| `type` | `string` |  | Optional marker type filter: Comment, Chapter, ColorGrade, Segmentation, WebLink, FLVCuePoint |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `hasMore` | `boolean` | yes | Whether more items exist beyond this page |
| `markers` | `array<object>` |  | Markers in the requested window (omitted when no markers found) |
| `markers[].color` | `string` |  | Non-localized marker color name (e.g. Green, Red, Blue, Yellow, Cyan, Magenta, Orange) |
| `markers[].comment` | `string` |  | Marker comment text; only present when non-empty |
| `markers[].duration` | `object` |  | Marker duration; only present for range markers |
| `markers[].duration.seconds` | `number` | yes |  |
| `markers[].endTime` | `object` |  | Marker end; only present for range markers |
| `markers[].endTime.seconds` | `number` | yes |  |
| `markers[].guid` | `string` |  | Stable marker id (Base64 id) for use in follow-up write operations |
| `markers[].name` | `string` |  | Marker name; only present when non-empty |
| `markers[].time` | `object` |  | Marker position  |
| `markers[].time.seconds` | `number` | yes |  |
| `markers[].type` | `string` |  | Marker type, e.g. Comment, Chapter, ColorGrade, Segmentation, WebLink, FLVCuePoint |
| `nextCursor` | `string` |  | Opaque token; pass as cursor to fetch the next page without gaps |
| `reachedTime` | `object` | yes | Start time of the last returned item |
| `reachedTime.seconds` | `number` | yes |  |
| `totalCount` | `integer` | yes | Total markers matching the type filter, independent of cursor position |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getMarkers",
  "title": "Get Markers",
  "description": "Returns markers from a sequence or clip project item. For sequence items the sequence-level (timeline) markers are returned. For clip items the clip-level markers on the master clip are returned. Filter by type (Comment, Chapter, ColorGrade, Segmentation, WebLink, FLVCuePoint) or omit for all. Pagination: omit cursor on the first call; pass nextCursor back as cursor to fetch the next page without gaps or duplicates.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "cursor": {
        "description": "Opaque continuation token from nextCursor; when present startTime is ignored",
        "type": "string"
      },
      "itemId": {
        "description": "Project item id of the sequence or clip; accepts sequenceId as alias",
        "type": "string"
      },
      "limit": {
        "description": "Max markers per page (default 200, 0 = count only)",
        "type": "integer"
      },
      "startTime": {
        "description": "Seek to this time on the first call; ignored when cursor is present (default 0)",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      },
      "type": {
        "description": "Optional marker type filter: Comment, Chapter, ColorGrade, Segmentation, WebLink, FLVCuePoint",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "itemId"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "hasMore": {
        "description": "Whether more items exist beyond this page",
        "type": "boolean"
      },
      "markers": {
        "description": "Markers in the requested window (omitted when no markers found)",
        "items": {
          "properties": {
            "color": {
              "description": "Non-localized marker color name (e.g. Green, Red, Blue, Yellow, Cyan, Magenta, Orange)",
              "type": "string"
            },
            "comment": {
              "description": "Marker comment text; only present when non-empty",
              "type": "string"
            },
            "duration": {
              "description": "Marker duration; only present for range markers",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "endTime": {
              "description": "Marker end; only present for range markers",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "guid": {
              "description": "Stable marker id (Base64 id) for use in follow-up write operations",
              "type": "string"
            },
            "name": {
              "description": "Marker name; only present when non-empty",
              "type": "string"
            },
            "time": {
              "description": "Marker position ",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "type": {
              "description": "Marker type, e.g. Comment, Chapter, ColorGrade, Segmentation, WebLink, FLVCuePoint",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "nextCursor": {
        "description": "Opaque token; pass as cursor to fetch the next page without gaps",
        "type": "string"
      },
      "reachedTime": {
        "description": "Start time of the last returned item",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      },
      "totalCount": {
        "description": "Total markers matching the type filter, independent of cursor position",
        "type": "integer"
      }
    },
    "required": [
      "totalCount",
      "hasMore",
      "reachedTime"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "read",
      "marker",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getMasks

**Get Masks**

> **In plain English:** Read-only. Lists the masks on video clips in a sequence, whether or not they are assigned to anything. It can also include each mask's parameters and its bounding-box region in the sequence frame at a chosen time. Results come back in pages. Use it to audit masks or to find the parameter numbers that editMask can change.
>
> **Key inputs:** sequenceId; nodeIds (the video clips to check); includeParams and includeBoundingBox (optional extra detail); time (optional frame time for the bounding box)

**Official description:** Masks on clips, assigned or not (batch nodeIds), with the host/address other mask tools take. includeParams: all params, settable by paramIndex via [`editMask`](#editmask) setParams; includeBoundingBox: region, normalized to the sequence frame ([`renderFrame`](#renderframe) space) at optional time (seconds). Paginated via nextCursor -> cursor, same nodeIds.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `read`, `effect`, `masks`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `cursor` | `string` |  | Opaque nextCursor from the previous page; same sequenceId and nodeIds |
| `includeBoundingBox` | `boolean` |  | Include object/vector mask boundingBox (default false) |
| `includeParams` | `boolean` |  | Include mask params (default false) |
| `limit` | `integer` |  | Max masks per page (default 50, 0 = counts only); large pages end early |
| `nodeIds` | `array<integer>` | yes | One or more video clip nodeIds to list masks for |
| `sequenceId` | `string` | yes | Sequence id containing the clips |
| `time` | `object` |  | Sequence time for boundingBox; must fall on each clip; default each clip's start |
| `time.seconds` | `number` | yes |  |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Rows on this page with status error |
| `hasMore` | `boolean` | yes | True if more rows or masks follow this page |
| `nextCursor` | `string` |  | Pass as cursor for the next page; absent when hasMore is false |
| `results` | `array<object>` | yes | Rows on this page, in request order |
| `results[].count` | `integer` |  | Total masks on the clip, across all pages |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].masks` | `array<object>` |  | This page's masks on the clip (unassigned, then assigned); omitted when limit=0 |
| `results[].masks[].assigned` | `boolean` | yes | Whether the mask is attached to a rendering host |
| `results[].masks[].boundingBox` | `object` |  | Mask region [0,1] at time; only with includeBoundingBox |
| `results[].masks[].boundingBox.height` | `number` | yes | Height [0,1] |
| `results[].masks[].boundingBox.width` | `number` | yes | Width [0,1] |
| `results[].masks[].boundingBox.x` | `number` | yes | Left [0,1] |
| `results[].masks[].boundingBox.y` | `number` | yes | Top [0,1] |
| `results[].masks[].componentIndex` | `integer` | yes | Mask index on its host |
| `results[].masks[].displayName` | `string` | yes | Human-readable mask name |
| `results[].masks[].hasKeyframes` | `boolean` |  | True once tracked; only when needsTracking |
| `results[].masks[].inverted` | `boolean` |  | True if the mask is inverted |
| `results[].masks[].needsTracking` | `boolean` | yes | True for object / vector masks; false for hsl / luminance masks, which don't need tracking |
| `results[].masks[].params` | `array<object>` |  | Mask params; only with includeParams |
| `results[].masks[].params[].canTimeVary` | `boolean` | yes | True if keyframes can be added |
| `results[].masks[].params[].controlType` | `"range"` \| `"angle"` \| `"checkbox"` \| `"color"` \| `"point"` \| `"combo"` \| `"button"` \| `"other"` | yes | UI control type |
| `results[].masks[].params[].displayName` | `string` | yes | Human-readable parameter name |
| `results[].masks[].params[].enumItems` | `array<string>` |  | Combo menu items (combo types only) |
| `results[].masks[].params[].groupPath` | `array<string>` |  | Ordered list of group names enclosing this parameter (e.g. ["Basic Correction"] for Lumetri); absent when the parameter is at the top level |
| `results[].masks[].params[].isTimeVarying` | `boolean` | yes | True if keyframes are currently set |
| `results[].masks[].params[].max` | `number` |  | Maximum value (numeric types only) |
| `results[].masks[].params[].min` | `number` |  | Minimum value (numeric types only) |
| `results[].masks[].params[].paramIndex` | `integer` | yes | Zero-based parameter index within the component |
| `results[].masks[].params[].value` | `number \| boolean \| object` |  | One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType "object"); its keys depend on the specific parameter and are shown by that param's value in [`getEffectParams`](#geteffectparams) (e.g. {x, y} point, {r, g, b, a} color) |
| `results[].masks[].params[].valueType` | `"float"` \| `"int"` \| `"bool"` \| `"object"` \| `"other"` | yes | Parameter data type: "float"/"int"/"bool" are scalars; "object" is any structured value (e.g. {r,g,b,a} color, {x,y} point) whose exact keys are shown by this param's `value`; "other" is an unsupported type. |
| `results[].masks[].parentComponentId` | `integer` |  | Component ID of the hosting component |
| `results[].masks[].parentComponentPath` | `array<integer>` |  | Id chain from the clip's component chain down to the hosting component |
| `results[].masks[].parentDisplayName` | `string` |  | Display name of the hosting component |
| `results[].masks[].parentEffectMatchName` | `string` |  | matchName of the hosting component |
| `results[].masks[].qualityMode` | `"sharp"` \| `"smooth"` |  | Object-mask quality mode |
| `results[].masks[].type` | `"object"` \| `"ellipse"` \| `"rectangle"` \| `"bezier"` \| `"hsl"` \| `"luminance"` \| `"unknown"` | yes | Mask type. Records how the mask was created; editing its path does not change it, so a reshaped ellipse still reports "ellipse" - vectorMaskParams' points are what it currently is |
| `results[].nodeId` | `integer` | yes | Requested clip nodeId |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `successCount` | `integer` | yes | Rows on this page with status ok |
| `totalCount` | `integer` | yes | Total masks across all requested clips |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getMasks",
  "title": "Get Masks",
  "description": "Masks on clips, assigned or not (batch nodeIds), with the host/address other mask tools take. includeParams: all params, settable by paramIndex via editMask setParams; includeBoundingBox: region, normalized to the sequence frame (renderFrame space) at optional time (seconds). Paginated via nextCursor -> cursor, same nodeIds.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "cursor": {
        "description": "Opaque nextCursor from the previous page; same sequenceId and nodeIds",
        "type": "string"
      },
      "includeBoundingBox": {
        "description": "Include object/vector mask boundingBox (default false)",
        "type": "boolean"
      },
      "includeParams": {
        "description": "Include mask params (default false)",
        "type": "boolean"
      },
      "limit": {
        "description": "Max masks per page (default 50, 0 = counts only); large pages end early",
        "type": "integer"
      },
      "nodeIds": {
        "description": "One or more video clip nodeIds to list masks for",
        "items": {
          "description": "Track-item nodeId of a video clip from getSequenceStructure",
          "type": "integer"
        },
        "type": "array"
      },
      "sequenceId": {
        "description": "Sequence id containing the clips",
        "type": "string"
      },
      "time": {
        "description": "Sequence time for boundingBox; must fall on each clip; default each clip's start",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "nodeIds"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Rows on this page with status error",
        "type": "integer"
      },
      "hasMore": {
        "description": "True if more rows or masks follow this page",
        "type": "boolean"
      },
      "nextCursor": {
        "description": "Pass as cursor for the next page; absent when hasMore is false",
        "type": "string"
      },
      "results": {
        "description": "Rows on this page, in request order",
        "items": {
          "properties": {
            "count": {
              "description": "Total masks on the clip, across all pages",
              "type": "integer"
            },
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "masks": {
              "description": "This page's masks on the clip (unassigned, then assigned); omitted when limit=0",
              "items": {
                "properties": {
                  "assigned": {
                    "description": "Whether the mask is attached to a rendering host",
                    "type": "boolean"
                  },
                  "boundingBox": {
                    "description": "Mask region [0,1] at time; only with includeBoundingBox",
                    "properties": {
                      "height": {
                        "description": "Height [0,1]",
                        "type": "number"
                      },
                      "width": {
                        "description": "Width [0,1]",
                        "type": "number"
                      },
                      "x": {
                        "description": "Left [0,1]",
                        "type": "number"
                      },
                      "y": {
                        "description": "Top [0,1]",
                        "type": "number"
                      }
                    },
                    "required": [
                      "x",
                      "y",
                      "width",
                      "height"
                    ],
                    "type": "object"
                  },
                  "componentIndex": {
                    "description": "Mask index on its host",
                    "type": "integer"
                  },
                  "displayName": {
                    "description": "Human-readable mask name",
                    "type": "string"
                  },
                  "hasKeyframes": {
                    "description": "True once tracked; only when needsTracking",
                    "type": "boolean"
                  },
                  "inverted": {
                    "description": "True if the mask is inverted",
                    "type": "boolean"
                  },
                  "needsTracking": {
                    "description": "True for object / vector masks; false for hsl / luminance masks, which don't need tracking",
                    "type": "boolean"
                  },
                  "params": {
                    "description": "Mask params; only with includeParams",
                    "items": {
                      "properties": {
                        "canTimeVary": {
                          "description": "True if keyframes can be added",
                          "type": "boolean"
                        },
                        "controlType": {
                          "description": "UI control type",
                          "enum": [
                            "range",
                            "angle",
                            "checkbox",
                            "color",
                            "point",
                            "combo",
                            "button",
                            "other"
                          ],
                          "type": "string"
                        },
                        "displayName": {
                          "description": "Human-readable parameter name",
                          "type": "string"
                        },
                        "enumItems": {
                          "description": "Combo menu items (combo types only)",
                          "items": {
                            "description": "Item label",
                            "type": "string"
                          },
                          "type": "array"
                        },
                        "groupPath": {
                          "description": "Ordered list of group names enclosing this parameter (e.g. [\"Basic Correction\"] for Lumetri); absent when the parameter is at the top level",
                          "items": {
                            "description": "Group name",
                            "type": "string"
                          },
                          "type": "array"
                        },
                        "isTimeVarying": {
                          "description": "True if keyframes are currently set",
                          "type": "boolean"
                        },
                        "max": {
                          "description": "Maximum value (numeric types only)",
                          "type": "number"
                        },
                        "min": {
                          "description": "Minimum value (numeric types only)",
                          "type": "number"
                        },
                        "paramIndex": {
                          "description": "Zero-based parameter index within the component",
                          "type": "integer"
                        },
                        "value": {
                          "description": "One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType \"object\"); its keys depend on the specific parameter and are shown by that param's value in getEffectParams (e.g. {x, y} point, {r, g, b, a} color)",
                          "type": [
                            "number",
                            "boolean",
                            "object"
                          ]
                        },
                        "valueType": {
                          "description": "Parameter data type: \"float\"/\"int\"/\"bool\" are scalars; \"object\" is any structured value (e.g. {r,g,b,a} color, {x,y} point) whose exact keys are shown by this param's `value`; \"other\" is an unsupported type.",
                          "enum": [
                            "float",
                            "int",
                            "bool",
                            "object",
                            "other"
                          ],
                          "type": "string"
                        }
                      },
                      "required": [
                        "paramIndex",
                        "displayName",
                        "valueType",
                        "controlType",
                        "canTimeVary",
                        "isTimeVarying"
                      ],
                      "type": "object"
                    },
                    "type": "array"
                  },
                  "parentComponentId": {
                    "description": "Component ID of the hosting component",
                    "type": "integer"
                  },
                  "parentComponentPath": {
                    "description": "Id chain from the clip's component chain down to the hosting component",
                    "items": {
                      "description": "Component ID",
                      "type": "integer"
                    },
                    "type": "array"
                  },
                  "parentDisplayName": {
                    "description": "Display name of the hosting component",
                    "type": "string"
                  },
                  "parentEffectMatchName": {
                    "description": "matchName of the hosting component",
                    "type": "string"
                  },
                  "qualityMode": {
                    "description": "Object-mask quality mode",
                    "enum": [
                      "sharp",
                      "smooth"
                    ],
                    "type": "string"
                  },
                  "type": {
                    "description": "Mask type. Records how the mask was created; editing its path does not change it, so a reshaped ellipse still reports \"ellipse\" - vectorMaskParams' points are what it currently is",
                    "enum": [
                      "object",
                      "ellipse",
                      "rectangle",
                      "bezier",
                      "hsl",
                      "luminance",
                      "unknown"
                    ],
                    "type": "string"
                  }
                },
                "required": [
                  "componentIndex",
                  "assigned",
                  "type",
                  "displayName",
                  "needsTracking"
                ],
                "type": "object"
              },
              "type": "array"
            },
            "nodeId": {
              "description": "Requested clip nodeId",
              "type": "integer"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            }
          },
          "required": [
            "nodeId",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Rows on this page with status ok",
        "type": "integer"
      },
      "totalCount": {
        "description": "Total masks across all requested clips",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount",
      "totalCount",
      "hasMore"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "read",
      "effect",
      "masks",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getOpenProjects

**Get Open Projects**

> **In plain English:** Read-only. Lists every project that is currently open in Premiere Pro, with each one's agent project ID, file path, and which one is active. Almost every other tool needs the project ID this returns, so it is usually the first call you make.
>
> **Key inputs:** None required

**Official description:** Returns all currently open projects with agentProjectId, path, and active state.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `list`, `open`, `project`, `premiere`

**Parameters:** none

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `projects` | `array<object>` |  | All currently open projects; omitted when none are open |
| `projects[].agentProjectId` | `string` | yes | Stable project identifier accepted by all tools that take agentProjectId |
| `projects[].isActive` | `boolean` | yes | True when this is the currently active project |
| `projects[].name` | `string` | yes | Project display name |
| `projects[].path` | `string` | yes | Absolute path to the .prproj file on disk |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getOpenProjects",
  "title": "Get Open Projects",
  "description": "Returns all currently open projects with agentProjectId, path, and active state.",
  "inputSchema": {
    "properties": {},
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "projects": {
        "description": "All currently open projects; omitted when none are open",
        "items": {
          "properties": {
            "agentProjectId": {
              "description": "Stable project identifier accepted by all tools that take agentProjectId",
              "type": "string"
            },
            "isActive": {
              "description": "True when this is the currently active project",
              "type": "boolean"
            },
            "name": {
              "description": "Project display name",
              "type": "string"
            },
            "path": {
              "description": "Absolute path to the .prproj file on disk",
              "type": "string"
            }
          },
          "required": [
            "agentProjectId",
            "name",
            "path",
            "isActive"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "list",
      "open",
      "project",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getProgress

**Get Progress**

> **In plain English:** Read-only. Checks on a background job such as a transcription or a render sent to Media Encoder, using the progress ID that the starting tool returned. It reports whether the job is in progress, complete, cancelled, failed, or paused, plus a 0-1 progress value and the job's title. Use it to wait on long jobs.
>
> **Key inputs:** progressID (from the tool that started the job); delaySeconds (optional wait of up to 60 seconds between checks)

**Official description:** Checks the status of a background job or task (e.g. a transcription or render) by its progress ID - the GUID returned by tools that start asynchronous work (e.g. [`getTranscript`](#gettranscript) with [`createTranscript`](#createtranscript)=true, or [`exportMedia`](#exportmedia) in 'ame' mode). Returns status ('inProgress', 'complete', 'cancelled', 'failed', 'paused', or 'unknown'), a normalized progress value (0-1), and the operation title when available.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `background`, `task`, `job`, `status`, `progress`, `poll`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `delaySeconds` | `number` |  | Delay the response by this many seconds (0-60). Useful for polling: avoids an immediate round-trip when the operation is still running. Default is 0 (no delay). |
| `progressID` | `string` | yes | Unique progress-tracking ID returned by the tool that started the operation |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `error` | `string` |  | Present only when the progress item could not be found |
| `estimatedRemainingSeconds` | `number` |  | Estimated seconds remaining based on elapsed time and current progress. Only present when the operation is in progress and progress is greater than zero. |
| `progress` | `number` |  | Normalized progress value 0-1 |
| `progressID` | `string` |  | The queried progress ID (echoed back) |
| `status` | `string` |  | One of: 'inProgress', 'complete', 'cancelled', 'failed', 'paused', 'unknown' |
| `statusMessage` | `string` |  | Optional status message from the operation |
| `title` | `string` |  | Operation title; may be empty |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getProgress",
  "title": "Get Progress",
  "description": "Checks the status of a background job or task (e.g. a transcription or render) by its progress ID - the GUID returned by tools that start asynchronous work (e.g. getTranscript with createTranscript=true, or exportMedia in 'ame' mode). Returns status ('inProgress', 'complete', 'cancelled', 'failed', 'paused', or 'unknown'), a normalized progress value (0-1), and the operation title when available.",
  "inputSchema": {
    "properties": {
      "delaySeconds": {
        "description": "Delay the response by this many seconds (0-60). Useful for polling: avoids an immediate round-trip when the operation is still running. Default is 0 (no delay).",
        "type": "number"
      },
      "progressID": {
        "description": "Unique progress-tracking ID returned by the tool that started the operation",
        "type": "string"
      }
    },
    "required": [
      "progressID"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "error": {
        "description": "Present only when the progress item could not be found",
        "type": "string"
      },
      "estimatedRemainingSeconds": {
        "description": "Estimated seconds remaining based on elapsed time and current progress. Only present when the operation is in progress and progress is greater than zero.",
        "type": "number"
      },
      "progress": {
        "description": "Normalized progress value 0-1",
        "type": "number"
      },
      "progressID": {
        "description": "The queried progress ID (echoed back)",
        "type": "string"
      },
      "status": {
        "description": "One of: 'inProgress', 'complete', 'cancelled', 'failed', 'paused', 'unknown'",
        "type": "string"
      },
      "statusMessage": {
        "description": "Optional status message from the operation",
        "type": "string"
      },
      "title": {
        "description": "Operation title; may be empty",
        "type": "string"
      }
    },
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "background",
      "task",
      "job",
      "status",
      "progress",
      "poll",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getProjectInfo

**Get Project Info**

> **In plain English:** Read-only. Shows the selected project's name, file location, general settings, and where its scratch disks are. Use it to confirm you are working in the right project or to check project-level settings.
>
> **Key inputs:** agentProjectId (from getOpenProjects)

**Official description:** Returns the selected project's name, file path, general settings, and resolved scratch disk locations.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `files`, `project`, `premiere`

**_meta:** `{"valueCategory": "Read / Inspect"}`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Stable identifier of the project |
| `general` | `object` | yes |  |
| `general.actionSafe` | `object` | yes |  |
| `general.actionSafe.heightPercent` | `number` | yes | Vertical safe-area inset, in percent |
| `general.actionSafe.widthPercent` | `number` | yes | Horizontal safe-area inset, in percent |
| `general.audioDisplayFormat` | `string` | yes | Project audio time display format |
| `general.titleSafe` | `object` | yes |  |
| `general.titleSafe.heightPercent` | `number` | yes | Vertical safe-area inset, in percent |
| `general.titleSafe.widthPercent` | `number` | yes | Horizontal safe-area inset, in percent |
| `general.usePreviewCache` | `boolean` | yes | Use the rendered preview cache |
| `general.videoDisplayFormat` | `string` | yes | Project video time display format |
| `name` | `string` | yes | Project display name |
| `path` | `string` | yes | Absolute path to the project file |
| `scratchDisks` | `object` | yes |  |
| `scratchDisks.audioPreviews` | `string` |  | Resolved audio preview folder |
| `scratchDisks.autoSave` | `string` |  | Resolved auto-save folder |
| `scratchDisks.capsuleMedia` | `string` |  | Resolved capsule media folder |
| `scratchDisks.captureAndGenerate` | `string` |  | Resolved captured and generated media folder |
| `scratchDisks.ccLibraries` | `string` |  | Resolved Creative Cloud Libraries folder |
| `scratchDisks.videoPreviews` | `string` |  | Resolved video preview folder |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getProjectInfo",
  "title": "Get Project Info",
  "description": "Returns the selected project's name, file path, general settings, and resolved scratch disk locations.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "agentProjectId": {
        "description": "Stable identifier of the project",
        "type": "string"
      },
      "general": {
        "properties": {
          "actionSafe": {
            "properties": {
              "heightPercent": {
                "description": "Vertical safe-area inset, in percent",
                "type": "number"
              },
              "widthPercent": {
                "description": "Horizontal safe-area inset, in percent",
                "type": "number"
              }
            },
            "required": [
              "widthPercent",
              "heightPercent"
            ],
            "type": "object"
          },
          "audioDisplayFormat": {
            "description": "Project audio time display format",
            "type": "string"
          },
          "titleSafe": {
            "properties": {
              "heightPercent": {
                "description": "Vertical safe-area inset, in percent",
                "type": "number"
              },
              "widthPercent": {
                "description": "Horizontal safe-area inset, in percent",
                "type": "number"
              }
            },
            "required": [
              "widthPercent",
              "heightPercent"
            ],
            "type": "object"
          },
          "usePreviewCache": {
            "description": "Use the rendered preview cache",
            "type": "boolean"
          },
          "videoDisplayFormat": {
            "description": "Project video time display format",
            "type": "string"
          }
        },
        "required": [
          "videoDisplayFormat",
          "audioDisplayFormat",
          "usePreviewCache",
          "actionSafe",
          "titleSafe"
        ],
        "type": "object"
      },
      "name": {
        "description": "Project display name",
        "type": "string"
      },
      "path": {
        "description": "Absolute path to the project file",
        "type": "string"
      },
      "scratchDisks": {
        "properties": {
          "audioPreviews": {
            "description": "Resolved audio preview folder",
            "type": "string"
          },
          "autoSave": {
            "description": "Resolved auto-save folder",
            "type": "string"
          },
          "capsuleMedia": {
            "description": "Resolved capsule media folder",
            "type": "string"
          },
          "captureAndGenerate": {
            "description": "Resolved captured and generated media folder",
            "type": "string"
          },
          "ccLibraries": {
            "description": "Resolved Creative Cloud Libraries folder",
            "type": "string"
          },
          "videoPreviews": {
            "description": "Resolved video preview folder",
            "type": "string"
          }
        },
        "type": "object"
      }
    },
    "required": [
      "agentProjectId",
      "name",
      "path",
      "general",
      "scratchDisks"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "files",
      "project",
      "premiere"
    ],
    "valueCategory": "Read / Inspect"
  }
}
```

</details>

[↑ Back to contents](#contents)

### getProjectItems

**Get Project Items**

> **In plain English:** Read-only. Gives a flat list of the project panel's bins, clips, and sequences with their names, paths, and item IDs. You can filter by type or a path pattern, or look up specific IDs. Results come back in pages. Use it to find footage or sequences and get the IDs other tools need.
>
> **Key inputs:** agentProjectId; type (bin, clip, or sequence) or path (a pattern such as Footage/* or **/*Interview*); itemIds (direct lookup); limit

**Official description:** Flat list of project items (name, path, itemId, type=bin|clip|sequence, parentId). Use itemId with other tools ([`getClipMetadata`](#getclipmetadata), moveProjectItems). Filter by type and/or path glob, or pass itemIds for direct lookup. Paginated: pass nextCursor back as cursor for the next page; limit=0 returns totalCount only.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `list`, `search`, `bin`, `project`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `cursor` | `string` |  | Opaque token from a prior nextCursor; pass unchanged for the next page |
| `itemIds` | `array<string>` |  | Look up specific items by id. Ignores type/path/maxDepth when set. |
| `limit` | `integer` |  | Max items to return per page (default 200, 0 = count only) |
| `maxDepth` | `integer` |  | Max traversal depth (default 50) |
| `path` | `string` |  | Glob on project path (e.g. 'Footage/*', '**/*Interview*') |
| `type` | `"clip"` \| `"bin"` \| `"sequence"` |  | Filter by item type |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `hasMore` | `boolean` | yes | Whether more items exist beyond this page |
| `items` | `array<object>` |  | Matched project items for this page; omitted when none match |
| `items[].itemId` | `string` | yes | Stable project item id; pass to [`getClipMetadata`](#getclipmetadata), moveProjectItems, etc. |
| `items[].name` | `string` | yes | Item display name |
| `items[].parentId` | `string` |  | Id of the containing bin (absent for root-level items) |
| `items[].path` | `string` | yes | Project-relative path (e.g. /Footage/interview.mp4) |
| `items[].type` | `"clip"` \| `"bin"` \| `"sequence"` | yes | Item kind |
| `nextCursor` | `string` |  | Pass as cursor for the next page; absent when hasMore is false |
| `totalCount` | `integer` | yes | Total matching items across all pages, independent of cursor |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getProjectItems",
  "title": "Get Project Items",
  "description": "Flat list of project items (name, path, itemId, type=bin|clip|sequence, parentId). Use itemId with other tools (getClipMetadata, moveProjectItems). Filter by type and/or path glob, or pass itemIds for direct lookup. Paginated: pass nextCursor back as cursor for the next page; limit=0 returns totalCount only.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "cursor": {
        "description": "Opaque token from a prior nextCursor; pass unchanged for the next page",
        "type": "string"
      },
      "itemIds": {
        "description": "Look up specific items by id. Ignores type/path/maxDepth when set.",
        "items": {
          "type": "string"
        },
        "type": "array"
      },
      "limit": {
        "description": "Max items to return per page (default 200, 0 = count only)",
        "type": "integer"
      },
      "maxDepth": {
        "description": "Max traversal depth (default 50)",
        "type": "integer"
      },
      "path": {
        "description": "Glob on project path (e.g. 'Footage/*', '**/*Interview*')",
        "type": "string"
      },
      "type": {
        "description": "Filter by item type",
        "enum": [
          "clip",
          "bin",
          "sequence"
        ],
        "type": "string"
      }
    },
    "required": [
      "agentProjectId"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "hasMore": {
        "description": "Whether more items exist beyond this page",
        "type": "boolean"
      },
      "items": {
        "description": "Matched project items for this page; omitted when none match",
        "items": {
          "properties": {
            "itemId": {
              "description": "Stable project item id; pass to getClipMetadata, moveProjectItems, etc.",
              "type": "string"
            },
            "name": {
              "description": "Item display name",
              "type": "string"
            },
            "parentId": {
              "description": "Id of the containing bin (absent for root-level items)",
              "type": "string"
            },
            "path": {
              "description": "Project-relative path (e.g. /Footage/interview.mp4)",
              "type": "string"
            },
            "type": {
              "description": "Item kind",
              "enum": [
                "clip",
                "bin",
                "sequence"
              ],
              "type": "string"
            }
          },
          "required": [
            "itemId",
            "name",
            "type",
            "path"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "nextCursor": {
        "description": "Pass as cursor for the next page; absent when hasMore is false",
        "type": "string"
      },
      "totalCount": {
        "description": "Total matching items across all pages, independent of cursor",
        "type": "integer"
      }
    },
    "required": [
      "totalCount",
      "hasMore"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "list",
      "search",
      "bin",
      "project",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getSequenceStructure

**Get Sequence Structure**

> **In plain English:** Read-only. Shows the tracks in a sequence and every clip on them, with timeline positions, source in and out points, clip names, and item types such as graphics, nested sequences, or adjustment layers. A summary-only mode gives just the track list and counts. Results come back in pages. Use it to understand how a timeline is built before changing it.
>
> **Key inputs:** sequenceId (from getProjectItems); trackFilter (video, audio, or data); startTime (where to begin); limit (0 for summary only)

**Official description:** Returns the internal structure of a sequence: tracks and clip items with timeline positions, source in/out, clip names, and each item's type (e.g. graphic, nested sequence, adjustmentLayer). Pagination: omit cursor on the first call (use startTime to seek); pass nextCursor from the response back as cursor to retrieve the next page without gaps or duplicates. Set limit=0 for summary only (tracks + counts, no items). Use [`getProjectItems`](#getprojectitems) with type 'sequence' to discover sequence ids.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `read`, `track`, `structure`, `sequence`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `cursor` | `string` |  | Opaque continuation token from nextCursor; when present startTime is ignored |
| `limit` | `integer` |  | Max track items to return (default 200, 0 = summary only) |
| `sequenceId` | `string` | yes | Project item id of the sequence |
| `startTime` | `object` |  | Seek to this time on the first call; ignored when cursor is present (default 0) |
| `startTime.seconds` | `number` | yes |  |
| `trackFilter` | `"video"` \| `"audio"` \| `"data"` |  | Restrict to track type: video, audio, or data |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `duration` | `object` | yes | Total sequence duration |
| `duration.seconds` | `number` | yes |  |
| `hasMore` | `boolean` | yes | Whether more items exist beyond the returned window |
| `height` | `integer` |  | Frame height in pixels |
| `isMulticam` | `boolean` |  | Whether the sequence is a multicam source sequence |
| `items` | `array<object>` |  | Track items in the requested window; omitted when limit=0 or no items in window |
| `items[].cameraIndex` | `integer` |  | Selected camera slot for multicam video clips |
| `items[].clipName` | `string` |  | Source clip name |
| `items[].duration` | `object` |  | Duration |
| `items[].duration.seconds` | `number` | yes |  |
| `items[].endTime` | `object` |  | Timeline end |
| `items[].endTime.seconds` | `number` | yes |  |
| `items[].linked` | `boolean` |  | Whether the item is linked to another track item |
| `items[].mediaType` | `"video"` \| `"audio"` \| `"data"` |  | Track item media type |
| `items[].muted` | `boolean` |  | Whether the item is muted (audio) / enabled (video) |
| `items[].nodeId` | `integer` |  | Stable runtime id; use to reference this item in other operations |
| `items[].sourceInPoint` | `object` |  | Source in point |
| `items[].sourceInPoint.seconds` | `number` | yes |  |
| `items[].sourceOutPoint` | `object` |  | Source out point |
| `items[].sourceOutPoint.seconds` | `number` | yes |  |
| `items[].startTime` | `object` |  | Timeline start |
| `items[].startTime.seconds` | `number` | yes |  |
| `items[].trackIndex` | `integer` |  | Track index |
| `items[].type` | `"clip"` \| `"sequence"` \| `"multicam"` \| `"graphic"` \| `"mogrt"` \| `"adjustmentLayer"` \| `"synthetic"` |  | What the clip is: clip (media), sequence (nested), multicam, graphic (native; readable with [`getGraphicsProperties`](#getgraphicsproperties)), mogrt, adjustmentLayer or synthetic (matte, bars, ...) |
| `name` | `string` | yes | Sequence name |
| `nextCursor` | `string` |  | Opaque pagination token; pass as cursor to fetch the next page without gaps (omitted when no more items) |
| `reachedTime` | `object` | yes | Timestamp of the last returned item (human-readable reference) |
| `reachedTime.seconds` | `number` | yes |  |
| `sequenceId` | `string` | yes | Sequence project item id |
| `totalCount` | `integer` | yes | Total clip items in sequence (across all matching tracks) |
| `tracks` | `array<object>` | yes | Tracks in the sequence |
| `tracks[].clipCount` | `integer` | yes | Number of clip items on this track |
| `tracks[].mediaType` | `"video"` \| `"audio"` \| `"data"` | yes | Media type of the track |
| `tracks[].name` | `string` | yes | Track name |
| `tracks[].trackIndex` | `integer` | yes | Track index (0-based) within its media type |
| `videoFrameRate` | `number` |  | Video frame rate in fps |
| `width` | `integer` |  | Frame width in pixels |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getSequenceStructure",
  "title": "Get Sequence Structure",
  "description": "Returns the internal structure of a sequence: tracks and clip items with timeline positions, source in/out, clip names, and each item's type (e.g. graphic, nested sequence, adjustmentLayer). Pagination: omit cursor on the first call (use startTime to seek); pass nextCursor from the response back as cursor to retrieve the next page without gaps or duplicates. Set limit=0 for summary only (tracks + counts, no items). Use getProjectItems with type 'sequence' to discover sequence ids.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "cursor": {
        "description": "Opaque continuation token from nextCursor; when present startTime is ignored",
        "type": "string"
      },
      "limit": {
        "description": "Max track items to return (default 200, 0 = summary only)",
        "type": "integer"
      },
      "sequenceId": {
        "description": "Project item id of the sequence",
        "type": "string"
      },
      "startTime": {
        "description": "Seek to this time on the first call; ignored when cursor is present (default 0)",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      },
      "trackFilter": {
        "description": "Restrict to track type: video, audio, or data",
        "enum": [
          "video",
          "audio",
          "data"
        ],
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "duration": {
        "description": "Total sequence duration",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      },
      "hasMore": {
        "description": "Whether more items exist beyond the returned window",
        "type": "boolean"
      },
      "height": {
        "description": "Frame height in pixels",
        "type": "integer"
      },
      "isMulticam": {
        "description": "Whether the sequence is a multicam source sequence",
        "type": "boolean"
      },
      "items": {
        "description": "Track items in the requested window; omitted when limit=0 or no items in window",
        "items": {
          "properties": {
            "cameraIndex": {
              "description": "Selected camera slot for multicam video clips",
              "type": "integer"
            },
            "clipName": {
              "description": "Source clip name",
              "type": "string"
            },
            "duration": {
              "description": "Duration",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "endTime": {
              "description": "Timeline end",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "linked": {
              "description": "Whether the item is linked to another track item",
              "type": "boolean"
            },
            "mediaType": {
              "description": "Track item media type",
              "enum": [
                "video",
                "audio",
                "data"
              ],
              "type": "string"
            },
            "muted": {
              "description": "Whether the item is muted (audio) / enabled (video)",
              "type": "boolean"
            },
            "nodeId": {
              "description": "Stable runtime id; use to reference this item in other operations",
              "type": "integer"
            },
            "sourceInPoint": {
              "description": "Source in point",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "sourceOutPoint": {
              "description": "Source out point",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "startTime": {
              "description": "Timeline start",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "trackIndex": {
              "description": "Track index",
              "type": "integer"
            },
            "type": {
              "description": "What the clip is: clip (media), sequence (nested), multicam, graphic (native; readable with getGraphicsProperties), mogrt, adjustmentLayer or synthetic (matte, bars, ...)",
              "enum": [
                "clip",
                "sequence",
                "multicam",
                "graphic",
                "mogrt",
                "adjustmentLayer",
                "synthetic"
              ],
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "name": {
        "description": "Sequence name",
        "type": "string"
      },
      "nextCursor": {
        "description": "Opaque pagination token; pass as cursor to fetch the next page without gaps (omitted when no more items)",
        "type": "string"
      },
      "reachedTime": {
        "description": "Timestamp of the last returned item (human-readable reference)",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      },
      "sequenceId": {
        "description": "Sequence project item id",
        "type": "string"
      },
      "totalCount": {
        "description": "Total clip items in sequence (across all matching tracks)",
        "type": "integer"
      },
      "tracks": {
        "description": "Tracks in the sequence",
        "items": {
          "properties": {
            "clipCount": {
              "description": "Number of clip items on this track",
              "type": "integer"
            },
            "mediaType": {
              "description": "Media type of the track",
              "enum": [
                "video",
                "audio",
                "data"
              ],
              "type": "string"
            },
            "name": {
              "description": "Track name",
              "type": "string"
            },
            "trackIndex": {
              "description": "Track index (0-based) within its media type",
              "type": "integer"
            }
          },
          "required": [
            "trackIndex",
            "mediaType",
            "clipCount",
            "name"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "videoFrameRate": {
        "description": "Video frame rate in fps",
        "type": "number"
      },
      "width": {
        "description": "Frame width in pixels",
        "type": "integer"
      }
    },
    "required": [
      "sequenceId",
      "name",
      "duration",
      "tracks",
      "totalCount",
      "hasMore",
      "reachedTime"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "read",
      "track",
      "structure",
      "sequence",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getTrackItemProperties

**Get Track Item Properties**

> **In plain English:** Read-only. Reads the name, mute state, color label, timeline start, end and duration, track number, and media type of specific clips on the timeline. It is the read-only counterpart to setTrackItemProperties. A bad ID returns an error for that clip only, without failing the whole request.
>
> **Key inputs:** sequenceId (the sequence holding the clips); nodeIds (the clips to read, found with getSequenceStructure)

**Official description:** Checks the current name, mute state, color label, and other per-instance properties of one or more timeline clips. Returns properties for one or more track items identified by nodeId within a sequence - the read counterpart to [`setTrackItemProperties`](#settrackitemproperties), mirroring its supported fields (name, muted, colorLabel, colorIndex), plus contextual identity fields: timeline start/end/duration, track index, and media type. Use [`getSequenceStructure`](#getsequencestructure) to discover nodeId values. Invalid nodeIds produce per-item errors without aborting the entire request.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `name`, `read`, `track`, `premiere`, `muted`, `properties`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `nodeIds` | `array<integer>` | yes | One or more nodeIds to query |
| `sequenceId` | `string` | yes | Sequence containing the track items |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items that failed |
| `results` | `array<object>` | yes | Per-item results in request order |
| `results[].colorIndex` | `integer` |  | Label color index 0-15 |
| `results[].colorLabel` | `string` |  | Label color name |
| `results[].duration` | `object` |  | Duration |
| `results[].duration.seconds` | `number` | yes |  |
| `results[].endTime` | `object` |  | Timeline end |
| `results[].endTime.seconds` | `number` | yes |  |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].mediaType` | `"video"` \| `"audio"` \| `"data"` |  | Track media type |
| `results[].muted` | `boolean` |  | Whether the track item is muted |
| `results[].name` | `string` |  | Per-instance clip name |
| `results[].nodeId` | `integer` | yes | Requested nodeId |
| `results[].startTime` | `object` |  | Timeline start |
| `results[].startTime.seconds` | `number` | yes |  |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `results[].trackIndex` | `integer` |  | Zero-based track index |
| `successCount` | `integer` | yes | Number of items returned successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getTrackItemProperties",
  "title": "Get Track Item Properties",
  "description": "Checks the current name, mute state, color label, and other per-instance properties of one or more timeline clips. Returns properties for one or more track items identified by nodeId within a sequence - the read counterpart to setTrackItemProperties, mirroring its supported fields (name, muted, colorLabel, colorIndex), plus contextual identity fields: timeline start/end/duration, track index, and media type. Use getSequenceStructure to discover nodeId values. Invalid nodeIds produce per-item errors without aborting the entire request.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "nodeIds": {
        "description": "One or more nodeIds to query",
        "items": {
          "description": "Track item nodeId from getSequenceStructure",
          "type": "integer"
        },
        "type": "array"
      },
      "sequenceId": {
        "description": "Sequence containing the track items",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "nodeIds"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-item results in request order",
        "items": {
          "properties": {
            "colorIndex": {
              "description": "Label color index 0-15",
              "type": "integer"
            },
            "colorLabel": {
              "description": "Label color name",
              "type": "string"
            },
            "duration": {
              "description": "Duration",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "endTime": {
              "description": "Timeline end",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "mediaType": {
              "description": "Track media type",
              "enum": [
                "video",
                "audio",
                "data"
              ],
              "type": "string"
            },
            "muted": {
              "description": "Whether the track item is muted",
              "type": "boolean"
            },
            "name": {
              "description": "Per-instance clip name",
              "type": "string"
            },
            "nodeId": {
              "description": "Requested nodeId",
              "type": "integer"
            },
            "startTime": {
              "description": "Timeline start",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            },
            "trackIndex": {
              "description": "Zero-based track index",
              "type": "integer"
            }
          },
          "required": [
            "nodeId",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items returned successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "name",
      "read",
      "track",
      "premiere",
      "muted",
      "properties"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getTranscript

**Get Transcript**

> **In plain English:** Read-only. Returns the speech-to-text transcript or caption tracks for a clip or sequence. It can give segments, a word-by-word list with timing and confidence (including filler words and profanity tags), or a transcript document that editTranscript can accept back. The description recommends reading segments first, then words for the part you plan to edit. Results come back in pages.
>
> **Key inputs:** itemId (clip or sequence); type (transcript or captions); detail (segments, words, or spec); limit (segments or words per page)

**Official description:** Returns text segments for a clip or sequence project item. type='transcript': STT transcript data; works on clip items (clip-level transcripts) and sequence items (dynamic transcripts from Transcribe Sequence). type='captions': caption/subtitle data tracks; sequence items only. detail='words' returns a flat root-level word list with per-word timing, confidence and tags (silence excluded, punctuation kept as type='punctuation'; tags 'disfluency' = filler word, 'profanity'); limit then caps words, not segments. detail='spec' (type='transcript' only) returns a 'transcript' object in the Premiere Pro transcript JSON format (language, segments with words, speakers with UUID ids) - the same shape [`editTranscript`](#edittranscript) accepts, so read it, modify it and send it back; limit caps segments. Editing workflow: never edit from segment timecodes (too coarse). First read detail='segments' to understand the content, then read detail='words' for the target subrange and use only those word timecodes for edits. Pagination: omit cursor on the first call; pass nextCursor back as cursor for the next page (no gaps or duplicates).

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `read`, `transcript`, `words`, `captions`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `cursor` | `string` |  | Opaque continuation token from nextCursor; when present startTime is ignored |
| `detail` | `"segments"` \| `"words"` \| `"spec"` |  | segments (default) = text + timing per segment; words = flat word list with per-word timing (limit applies to words); spec = transcript JSON format document for [`editTranscript`](#edittranscript) (type=transcript only; limit applies to segments) |
| `itemId` | `string` | yes | Project item id of the clip or sequence to read transcript/captions from |
| `limit` | `integer` |  | Max segments or words (depending on detail) to return per page (default 100, 0 = count only) |
| `startTime` | `object` |  | Seek to this time on the first call; ignored when cursor is present (default 0) |
| `startTime.seconds` | `number` | yes |  |
| `type` | `"captions"` \| `"transcript"` | yes | captions = subtitle/caption tracks; transcript = STT transcript tracks |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `hasMore` | `boolean` |  | Whether more items exist beyond this page; omitted unless status=Complete |
| `language` | `string` |  | Primary language code; present for detail=segments/words when known |
| `nextCursor` | `string` |  | Opaque token; pass as cursor to fetch the next page without gaps |
| `progressTrackingId` | `string` |  | Progress tracking ID for an in-progress transcription; only present when status is 'Pending' |
| `reachedTime` | `object` |  | Start time of the last returned item; omitted unless status=Complete |
| `reachedTime.seconds` | `number` | yes |  |
| `segments` | `array<object>` |  | Text segments; present when detail=segments (omitted when detail=words or no data) |
| `segments[].endTime` | `object` |  | Segment end |
| `segments[].endTime.seconds` | `number` | yes |  |
| `segments[].language` | `string` |  | Segment language code, e.g. 'en-us'; omitted when unknown |
| `segments[].speaker` | `string` |  | Speaker display name; only present when speaker diarization data is available |
| `segments[].speakerId` | `string` |  | Speaker id (matches speakers[].id); only present when the segment has a speaker |
| `segments[].startTime` | `object` |  | Segment start |
| `segments[].startTime.seconds` | `number` | yes |  |
| `segments[].text` | `string` |  | Segment plain text; multiple blocks joined with newline |
| `segments[].trackIndex` | `integer` |  | Data track index; only present for segments read from sequence data tracks |
| `speakers` | `array<object>` |  | All speakers of the transcript; present for detail=segments/words when speaker data exists |
| `speakers[].id` | `string` | yes | Speaker id |
| `speakers[].name` | `string` |  | Speaker display name; omitted for unnamed speakers |
| `status` | `string` |  | Transcript status: 'Complete' if a valid transcript exists, 'Transcript Missing' if none exists, 'Pending' if transcription is in progress |
| `totalCount` | `integer` |  | Total segments (detail=segments/spec) or words (detail=words) across all matching tracks, independent of cursor position; omitted unless status=Complete |
| `transcript` | `object` |  | Transcript JSON format document for this page; present when detail=spec. speakers lists all speakers of the transcript, not only those on this page |
| `transcript.language` | `string` | yes | Primary language code, e.g. 'en-us' ('??-??' = unknown) |
| `transcript.segments` | `array<object>` |  | Speech segments in time order; omitted when empty |
| `transcript.segments[].duration` | `number` | yes | Segment duration in seconds |
| `transcript.segments[].language` | `string` | yes | Segment language code, e.g. 'en-us' ('??-??' = unknown) |
| `transcript.segments[].speaker` | `string` | yes | Speaker UUID; references an entry of speakers. The nil UUID means no speaker |
| `transcript.segments[].start` | `number` | yes | Segment start in seconds |
| `transcript.segments[].words` | `array<object>` | yes | Words in time order |
| `transcript.segments[].words[].confidence` | `number` | yes | Recognition confidence 0..1 (input default 1) |
| `transcript.segments[].words[].duration` | `number` | yes | Word duration in seconds (>= 0) |
| `transcript.segments[].words[].eos` | `boolean` | yes | True if this word ends a sentence (input default false) |
| `transcript.segments[].words[].start` | `number` | yes | Word start in seconds from the beginning of the clip |
| `transcript.segments[].words[].tags` | `array<string>` |  | Word tags; 'disfluency' marks filler words, 'profanity' marks profane words. Omitted in output when empty (input default []) |
| `transcript.segments[].words[].text` | `string` | yes | Word text, including attached punctuation |
| `transcript.segments[].words[].type` | `"word"` \| `"punctuation"` | yes | Entry type (input default 'word') |
| `transcript.speakers` | `array<object>` |  | All speakers of the transcript; omitted when there are none |
| `transcript.speakers[].id` | `string` | yes | Speaker UUID (8-4-4-4-12) |
| `transcript.speakers[].name` | `string` |  | Speaker display name; omitted for unnamed speakers |
| `words` | `array<object>` |  | Flat word list with per-word timing; present when detail=words (replaces segments) |
| `words[].confidence` | `number` |  | Recognition confidence 0..1 |
| `words[].endTime` | `object` |  | Word end |
| `words[].endTime.seconds` | `number` | yes |  |
| `words[].eos` | `boolean` |  | Present and true only when this word ends a sentence |
| `words[].startTime` | `object` |  | Word start |
| `words[].startTime.seconds` | `number` | yes |  |
| `words[].tags` | `array<string>` |  | Present only when non-empty; 'disfluency' = filler word (um, uh), 'profanity' = profane word |
| `words[].text` | `string` |  | Word text |
| `words[].type` | `"word"` \| `"punctuation"` |  | Present only for punctuation entries ('punctuation') |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getTranscript",
  "title": "Get Transcript",
  "description": "Returns text segments for a clip or sequence project item. type='transcript': STT transcript data; works on clip items (clip-level transcripts) and sequence items (dynamic transcripts from Transcribe Sequence). type='captions': caption/subtitle data tracks; sequence items only. detail='words' returns a flat root-level word list with per-word timing, confidence and tags (silence excluded, punctuation kept as type='punctuation'; tags 'disfluency' = filler word, 'profanity'); limit then caps words, not segments. detail='spec' (type='transcript' only) returns a 'transcript' object in the Premiere Pro transcript JSON format (language, segments with words, speakers with UUID ids) - the same shape editTranscript accepts, so read it, modify it and send it back; limit caps segments. Editing workflow: never edit from segment timecodes (too coarse). First read detail='segments' to understand the content, then read detail='words' for the target subrange and use only those word timecodes for edits. Pagination: omit cursor on the first call; pass nextCursor back as cursor for the next page (no gaps or duplicates).",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "cursor": {
        "description": "Opaque continuation token from nextCursor; when present startTime is ignored",
        "type": "string"
      },
      "detail": {
        "description": "segments (default) = text + timing per segment; words = flat word list with per-word timing (limit applies to words); spec = transcript JSON format document for editTranscript (type=transcript only; limit applies to segments)",
        "enum": [
          "segments",
          "words",
          "spec"
        ],
        "type": "string"
      },
      "itemId": {
        "description": "Project item id of the clip or sequence to read transcript/captions from",
        "type": "string"
      },
      "limit": {
        "description": "Max segments or words (depending on detail) to return per page (default 100, 0 = count only)",
        "type": "integer"
      },
      "startTime": {
        "description": "Seek to this time on the first call; ignored when cursor is present (default 0)",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      },
      "type": {
        "description": "captions = subtitle/caption tracks; transcript = STT transcript tracks",
        "enum": [
          "captions",
          "transcript"
        ],
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "itemId",
      "type"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "hasMore": {
        "description": "Whether more items exist beyond this page; omitted unless status=Complete",
        "type": "boolean"
      },
      "language": {
        "description": "Primary language code; present for detail=segments/words when known",
        "type": "string"
      },
      "nextCursor": {
        "description": "Opaque token; pass as cursor to fetch the next page without gaps",
        "type": "string"
      },
      "progressTrackingId": {
        "description": "Progress tracking ID for an in-progress transcription; only present when status is 'Pending'",
        "type": "string"
      },
      "reachedTime": {
        "description": "Start time of the last returned item; omitted unless status=Complete",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      },
      "segments": {
        "description": "Text segments; present when detail=segments (omitted when detail=words or no data)",
        "items": {
          "properties": {
            "endTime": {
              "description": "Segment end",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "language": {
              "description": "Segment language code, e.g. 'en-us'; omitted when unknown",
              "type": "string"
            },
            "speaker": {
              "description": "Speaker display name; only present when speaker diarization data is available",
              "type": "string"
            },
            "speakerId": {
              "description": "Speaker id (matches speakers[].id); only present when the segment has a speaker",
              "type": "string"
            },
            "startTime": {
              "description": "Segment start",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "text": {
              "description": "Segment plain text; multiple blocks joined with newline",
              "type": "string"
            },
            "trackIndex": {
              "description": "Data track index; only present for segments read from sequence data tracks",
              "type": "integer"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "speakers": {
        "description": "All speakers of the transcript; present for detail=segments/words when speaker data exists",
        "items": {
          "properties": {
            "id": {
              "description": "Speaker id",
              "type": "string"
            },
            "name": {
              "description": "Speaker display name; omitted for unnamed speakers",
              "type": "string"
            }
          },
          "required": [
            "id"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "status": {
        "description": "Transcript status: 'Complete' if a valid transcript exists, 'Transcript Missing' if none exists, 'Pending' if transcription is in progress",
        "type": "string"
      },
      "totalCount": {
        "description": "Total segments (detail=segments/spec) or words (detail=words) across all matching tracks, independent of cursor position; omitted unless status=Complete",
        "type": "integer"
      },
      "transcript": {
        "description": "Transcript JSON format document for this page; present when detail=spec. speakers lists all speakers of the transcript, not only those on this page",
        "properties": {
          "language": {
            "description": "Primary language code, e.g. 'en-us' ('??-??' = unknown)",
            "type": "string"
          },
          "segments": {
            "description": "Speech segments in time order; omitted when empty",
            "items": {
              "properties": {
                "duration": {
                  "description": "Segment duration in seconds",
                  "type": "number"
                },
                "language": {
                  "description": "Segment language code, e.g. 'en-us' ('??-??' = unknown)",
                  "type": "string"
                },
                "speaker": {
                  "description": "Speaker UUID; references an entry of speakers. The nil UUID means no speaker",
                  "type": "string"
                },
                "start": {
                  "description": "Segment start in seconds",
                  "type": "number"
                },
                "words": {
                  "description": "Words in time order",
                  "items": {
                    "properties": {
                      "confidence": {
                        "description": "Recognition confidence 0..1 (input default 1)",
                        "type": "number"
                      },
                      "duration": {
                        "description": "Word duration in seconds (>= 0)",
                        "type": "number"
                      },
                      "eos": {
                        "description": "True if this word ends a sentence (input default false)",
                        "type": "boolean"
                      },
                      "start": {
                        "description": "Word start in seconds from the beginning of the clip",
                        "type": "number"
                      },
                      "tags": {
                        "description": "Word tags; 'disfluency' marks filler words, 'profanity' marks profane words. Omitted in output when empty (input default [])",
                        "items": {
                          "description": "Word tag",
                          "enum": [
                            "disfluency",
                            "profanity"
                          ],
                          "type": "string"
                        },
                        "type": "array"
                      },
                      "text": {
                        "description": "Word text, including attached punctuation",
                        "type": "string"
                      },
                      "type": {
                        "description": "Entry type (input default 'word')",
                        "enum": [
                          "word",
                          "punctuation"
                        ],
                        "type": "string"
                      }
                    },
                    "required": [
                      "text",
                      "start",
                      "duration",
                      "confidence",
                      "eos",
                      "type"
                    ],
                    "type": "object"
                  },
                  "type": "array"
                }
              },
              "required": [
                "start",
                "duration",
                "language",
                "speaker",
                "words"
              ],
              "type": "object"
            },
            "type": "array"
          },
          "speakers": {
            "description": "All speakers of the transcript; omitted when there are none",
            "items": {
              "properties": {
                "id": {
                  "description": "Speaker UUID (8-4-4-4-12)",
                  "type": "string"
                },
                "name": {
                  "description": "Speaker display name; omitted for unnamed speakers",
                  "type": "string"
                }
              },
              "required": [
                "id"
              ],
              "type": "object"
            },
            "type": "array"
          }
        },
        "required": [
          "language"
        ],
        "type": "object"
      },
      "words": {
        "description": "Flat word list with per-word timing; present when detail=words (replaces segments)",
        "items": {
          "properties": {
            "confidence": {
              "description": "Recognition confidence 0..1",
              "type": "number"
            },
            "endTime": {
              "description": "Word end",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "eos": {
              "description": "Present and true only when this word ends a sentence",
              "type": "boolean"
            },
            "startTime": {
              "description": "Word start",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "tags": {
              "description": "Present only when non-empty; 'disfluency' = filler word (um, uh), 'profanity' = profane word",
              "items": {
                "description": "Word tag",
                "enum": [
                  "disfluency",
                  "profanity"
                ],
                "type": "string"
              },
              "type": "array"
            },
            "text": {
              "description": "Word text",
              "type": "string"
            },
            "type": {
              "description": "Present only for punctuation entries ('punctuation')",
              "enum": [
                "word",
                "punctuation"
              ],
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      }
    },
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "read",
      "transcript",
      "words",
      "captions",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### getTypeScriptDefinitions

**Get TypeScript Definitions**

> **In plain English:** Read-only. Returns the TypeScript type definitions for the tools, meant for people writing scripts that run through executeMCPScript. It does not touch the project or the timeline. You would use it only when automating Premiere with custom scripts.
>
> **Key inputs:** names (optional list to limit output to certain tools); includeDescriptions (adds explanatory comments)

**Official description:** Returns TypeScript params/result types for MCP tools, for writing [`executeMCPScript`](#executemcpscript) scripts. See the `programmatic-tool-calling` skill.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `api`, `typescript`, `schema`, `typings`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `includeDescriptions` | `boolean` |  | Emit jsdoc from tool/field descriptions (default false). |
| `names` | `array<string>` |  | Restrict output to these tool names. Default: every registered tool. |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `tools` | `array<object>` | yes | Per-tool index of generated type names. |
| `tools[].name` | `string` | yes | Tool wire name. |
| `tools[].paramsType` | `string` | yes | TypeScript type name for the tool's params. |
| `tools[].resultType` | `string` | yes | TypeScript type name for the tool's structuredContent. |
| `typings` | `string` | yes | TypeScript .d.ts source text. |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "getTypeScriptDefinitions",
  "title": "Get TypeScript Definitions",
  "description": "Returns TypeScript params/result types for MCP tools, for writing executeMCPScript scripts. See the `programmatic-tool-calling` skill.",
  "inputSchema": {
    "properties": {
      "includeDescriptions": {
        "description": "Emit jsdoc from tool/field descriptions (default false).",
        "type": "boolean"
      },
      "names": {
        "description": "Restrict output to these tool names. Default: every registered tool.",
        "items": {
          "type": "string"
        },
        "type": "array"
      }
    },
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "tools": {
        "description": "Per-tool index of generated type names.",
        "items": {
          "properties": {
            "name": {
              "description": "Tool wire name.",
              "type": "string"
            },
            "paramsType": {
              "description": "TypeScript type name for the tool's params.",
              "type": "string"
            },
            "resultType": {
              "description": "TypeScript type name for the tool's structuredContent.",
              "type": "string"
            }
          },
          "required": [
            "name",
            "paramsType",
            "resultType"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "typings": {
        "description": "TypeScript .d.ts source text.",
        "type": "string"
      }
    },
    "required": [
      "typings",
      "tools"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "api",
      "typescript",
      "schema",
      "typings",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### importAfterEffectsProject

**Import After Effects Project**

> **In plain English:** Not read-only. Annotated as potentially destructive, so it can change the project. It brings compositions from After Effects project (.aep) files into Premiere without opening the UI. Use this instead of importFiles for .aep files. Each file's entry succeeds or fails on its own, and the results go into the chosen bin.
>
> **Key inputs:** agentProjectId; imports (each file path plus a composition name or index); targetBinId (optional destination bin)

**Official description:** Imports one or more compositions from After Effects project (.aep) files into the project, headlessly. Use this instead of [`importFiles`](#importfiles) for .aep files. Each entry in imports selects its composition with compName or compIndex; if both are omitted and that file has exactly one composition, it is imported automatically. Each entry succeeds or fails independently. Adds the imported compositions to the target bin (defaults to project root).

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `ingest`, `composition`, `after-effects`, `import`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `imports` | `array<object>` | yes | Ordered list of file/composition pairs to import |
| `imports[].compIndex` | `integer` |  | 0-based index of the composition to import, in project order. Mutually exclusive with compName. |
| `imports[].compName` | `string` |  | Name of the composition to import. Mutually exclusive with compIndex. If both compName and compIndex are omitted, the composition is auto-selected only when this file has exactly one. |
| `imports[].filePath` | `string` | yes | Absolute path to the After Effects project (.aep) file |
| `targetBinId` | `string` |  | Destination bin id for every import (defaults to project root) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` |  | Number of pairs that failed |
| `results` | `array<object>` |  | Per-pair results in input order |
| `results[].error` | `string` |  | Error message (present when status=error) |
| `results[].filePath` | `string` |  | Echo of the input filePath |
| `results[].importedItem` | `object` |  |  |
| `results[].importedItem.itemId` | `string` | yes | Stable project item id; pass to [`getClipMetadata`](#getclipmetadata), moveProjectItems, etc. |
| `results[].importedItem.name` | `string` | yes | Item display name |
| `results[].importedItem.type` | `string` |  | Item type (always "clip") |
| `results[].status` | `string` |  | "ok" or "error" |
| `successCount` | `integer` |  | Number of compositions successfully imported |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "importAfterEffectsProject",
  "title": "Import After Effects Project",
  "description": "Imports one or more compositions from After Effects project (.aep) files into the project, headlessly. Use this instead of importFiles for .aep files. Each entry in imports selects its composition with compName or compIndex; if both are omitted and that file has exactly one composition, it is imported automatically. Each entry succeeds or fails independently. Adds the imported compositions to the target bin (defaults to project root).",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "imports": {
        "description": "Ordered list of file/composition pairs to import",
        "items": {
          "properties": {
            "compIndex": {
              "description": "0-based index of the composition to import, in project order. Mutually exclusive with compName.",
              "type": "integer"
            },
            "compName": {
              "description": "Name of the composition to import. Mutually exclusive with compIndex. If both compName and compIndex are omitted, the composition is auto-selected only when this file has exactly one.",
              "type": "string"
            },
            "filePath": {
              "description": "Absolute path to the After Effects project (.aep) file",
              "type": "string"
            }
          },
          "required": [
            "filePath"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "targetBinId": {
        "description": "Destination bin id for every import (defaults to project root)",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "imports"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of pairs that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-pair results in input order",
        "items": {
          "properties": {
            "error": {
              "description": "Error message (present when status=error)",
              "type": "string"
            },
            "filePath": {
              "description": "Echo of the input filePath",
              "type": "string"
            },
            "importedItem": {
              "properties": {
                "itemId": {
                  "description": "Stable project item id; pass to getClipMetadata, moveProjectItems, etc.",
                  "type": "string"
                },
                "name": {
                  "description": "Item display name",
                  "type": "string"
                },
                "type": {
                  "description": "Item type (always \"clip\")",
                  "type": "string"
                }
              },
              "required": [
                "itemId",
                "name"
              ],
              "type": "object"
            },
            "status": {
              "description": "\"ok\" or \"error\"",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of compositions successfully imported",
        "type": "integer"
      }
    },
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "ingest",
      "composition",
      "after-effects",
      "import",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### importFiles

**Import Files**

> **In plain English:** Not read-only. Annotated as potentially destructive, so it can change the project. It brings media files from disk into the project's bins, defaulting to the top-level project. It returns the new items' IDs, names, and types. Use it to add footage, audio, or graphics to a project.
>
> **Key inputs:** agentProjectId; filePaths (full file paths on disk); targetBinId (optional destination bin)

**Official description:** Imports files from disk into the project. Files are added to the target bin (defaults to project root). Returns ids, names, and types of imported items.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `media`, `ingest`, `files`, `import`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `filePaths` | `array<string>` | yes | Absolute file paths on disk to import |
| `targetBinId` | `string` |  | Destination bin id (defaults to project root) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of paths that failed |
| `results` | `array<object>` | yes | One row per imported item (ok) or failed path (error) |
| `results[].error` | `string` |  | Why the path could not be imported |
| `results[].itemId` | `string` |  | Imported item id (present on success) |
| `results[].name` | `string` |  | Imported item name (present on success) |
| `results[].path` | `string` |  | Source file path (present on failure) |
| `results[].status` | `"ok"` \| `"error"` | yes | Per-entry outcome |
| `results[].type` | `string` |  | Item type: clip \| bin \| other (present on success) |
| `successCount` | `integer` | yes | Number of items imported |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "importFiles",
  "title": "Import Files",
  "description": "Imports files from disk into the project. Files are added to the target bin (defaults to project root). Returns ids, names, and types of imported items.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "filePaths": {
        "description": "Absolute file paths on disk to import",
        "items": {
          "type": "string"
        },
        "type": "array"
      },
      "targetBinId": {
        "description": "Destination bin id (defaults to project root)",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "filePaths"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of paths that failed",
        "type": "integer"
      },
      "results": {
        "description": "One row per imported item (ok) or failed path (error)",
        "items": {
          "properties": {
            "error": {
              "description": "Why the path could not be imported",
              "type": "string"
            },
            "itemId": {
              "description": "Imported item id (present on success)",
              "type": "string"
            },
            "name": {
              "description": "Imported item name (present on success)",
              "type": "string"
            },
            "path": {
              "description": "Source file path (present on failure)",
              "type": "string"
            },
            "status": {
              "description": "Per-entry outcome",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            },
            "type": {
              "description": "Item type: clip | bin | other (present on success)",
              "type": "string"
            }
          },
          "required": [
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items imported",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "media",
      "ingest",
      "files",
      "import",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### insertClipsToSequence

**Insert Clips to Sequence**

> **In plain English:** Not read-only. Annotated as potentially destructive, so it can change the timeline. It places one or more clips onto a sequence, either at a set time, appended to the end, or chained after the previous clip. It supports overwrite (default) or insert editing and three-point edits with source in and out points. If the sequence is empty, it can match the sequence's settings to the clip first.
>
> **Key inputs:** sequenceId; clips (each with itemId, startTime such as seconds, append, or chain, optional source in/out points, and optional target tracks); matchSequenceSettingsToClip (optional)

**Official description:** Places one or more clips onto the timeline. startTime: {seconds}, 'append', or 'chain' (default). mode: 'overwrite' (default) or 'insert'. sourceInPoint/sourceOutPoint implement 3-point editing in one call. tracks: target tracks [{trackType,trackIndex}] (0-based, at most one per media type), bypassing the source-track-indicator; only the listed media types are inserted (default: all media types on track 0). Empty sequence whose video settings differ from every inserted video clip's (if any one matches, nothing happens): keeps its settings by default, like the UI's Clip Mismatch dialog, and reports sequenceSettingsMismatch; matchSequenceSettingsToClip: true first changes the sequence to match the clip and reports sequenceSettingsChanged. Returns insertedItems[] per result in the same item shape as [`getSequenceStructure`](#getsequencestructure). Examples: (1) one clip at t=0: {"agentProjectId":"p","sequenceId":"s","clips":[{"itemId":"A","startTime":{"seconds":0}}]} (2) append clip-A then chain clip-B: {"clips":[{"itemId":"A","startTime":"append"},{"itemId":"B"}]} (3) 3-point edit, video only on V2, source 2-8 s at t=5: {"clips":[{"itemId":"C","startTime":{"seconds":5},"sourceInPoint":{"seconds":2},"sourceOutPoint":{"seconds":8},"tracks":[{"trackType":"video","trackIndex":1}]}]} (4) J-cut, audio 2 s before video: {"clips":[{"itemId":"D","startTime":{"seconds":10},"tracks":[{"trackType":"audio","trackIndex":0}]},{"itemId":"D","startTime":{"seconds":12},"tracks":[{"trackType":"video","trackIndex":0}]}]}

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `overwrite`, `insert`, `sequence`, `append`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `clips` | `array<object>` | yes | Ordered list of clips to insert |
| `clips[].itemId` | `string` | yes | Project item id of the clip to insert |
| `clips[].mode` | `string` |  | Placement mode: overwrite (default) or insert (ripple) |
| `clips[].sourceInPoint` | `object` |  | Source-media in-point: only this portion of the clip onwards is placed on the timeline. Implements 3-point editing without a separate trimTimelineItems call. |
| `clips[].sourceInPoint.seconds` | `number` | yes |  |
| `clips[].sourceOutPoint` | `object` |  | Source-media out-point: the clip is trimmed to end at this source time. Combine with sourceInPoint to insert an exact subrange of the source. |
| `clips[].sourceOutPoint.seconds` | `number` | yes |  |
| `clips[].startTime` | `object \| string` |  | Exactly one of: [seconds]. Also accepts: string ("append" \| "chain") |
| `clips[].startTime.seconds` | `number` |  |  |
| `clips[].tracks` | `array<object>` |  | Target tracks. At most one per media type. Only the listed media types are inserted; Omit to insert all media types on track 0.  |
| `clips[].tracks[].trackIndex` | `integer` | yes | Track index (0-based) within its media type |
| `clips[].tracks[].trackType` | `"video"` \| `"audio"` \| `"data"` | yes | Track media type |
| `matchSequenceSettingsToClip` | `boolean` |  | Default false (keep the sequence settings). If true and the sequence is empty, first changes its settings to match the clips when they differ, as a separate undo step. |
| `sequenceId` | `string` | yes | Project item id of the destination sequence |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `results` | `array<object>` |  | Per-clip insertion results in input order (omitted when no clips were inserted) |
| `results[].error` | `string` |  | Present only when this clip could not be inserted |
| `results[].insertedItems` | `array<object>` |  | Inserted timeline items for this input clip; same shape as [`getSequenceStructure`](#getsequencestructure).items (omitted when no items were inserted) |
| `results[].insertedItems[].cameraIndex` | `integer` |  | Selected camera slot for multicam video clips |
| `results[].insertedItems[].clipName` | `string` |  | Source clip name |
| `results[].insertedItems[].duration` | `object` |  | Duration |
| `results[].insertedItems[].duration.seconds` | `number` | yes |  |
| `results[].insertedItems[].endTime` | `object` |  | Timeline end |
| `results[].insertedItems[].endTime.seconds` | `number` | yes |  |
| `results[].insertedItems[].linked` | `boolean` |  | Whether the item is linked to another track item |
| `results[].insertedItems[].mediaType` | `"video"` \| `"audio"` \| `"data"` |  | Track item media type |
| `results[].insertedItems[].muted` | `boolean` |  | Whether the item is muted (audio) / enabled (video) |
| `results[].insertedItems[].nodeId` | `integer` |  | Stable runtime id; use to reference this item in other operations |
| `results[].insertedItems[].sourceInPoint` | `object` |  | Source in point |
| `results[].insertedItems[].sourceInPoint.seconds` | `number` | yes |  |
| `results[].insertedItems[].sourceOutPoint` | `object` |  | Source out point |
| `results[].insertedItems[].sourceOutPoint.seconds` | `number` | yes |  |
| `results[].insertedItems[].startTime` | `object` |  | Timeline start |
| `results[].insertedItems[].startTime.seconds` | `number` | yes |  |
| `results[].insertedItems[].trackIndex` | `integer` |  | Track index |
| `results[].insertedItems[].type` | `"clip"` \| `"sequence"` \| `"multicam"` \| `"graphic"` \| `"mogrt"` \| `"adjustmentLayer"` \| `"synthetic"` |  | What the clip is: clip (media), sequence (nested), multicam, graphic (native; readable with [`getGraphicsProperties`](#getgraphicsproperties)), mogrt, adjustmentLayer or synthetic (matte, bars, ...) |
| `results[].itemId` | `string` |  | Echo of input itemId |
| `sequenceSettingsChanged` | `object` |  | Present only when the empty sequence's settings were changed to match the clips; lists only the settings that changed |
| `sequenceSettingsChanged.from` | `object` |  | Sequence settings before the change |
| `sequenceSettingsChanged.from.colorSpace` | `string` |  | Sequence color space |
| `sequenceSettingsChanged.from.fieldType` | `string` |  | progressive, upper_first, lower_first, or unknown |
| `sequenceSettingsChanged.from.height` | `integer` |  | Frame height in pixels |
| `sequenceSettingsChanged.from.pixelAspectRatio` | `number` |  | Pixel aspect ratio |
| `sequenceSettingsChanged.from.videoFrameRate` | `number` |  | Video frame rate in fps |
| `sequenceSettingsChanged.from.width` | `integer` |  | Frame width in pixels |
| `sequenceSettingsChanged.to` | `object` |  | Sequence settings after the change |
| `sequenceSettingsChanged.to.colorSpace` | `string` |  | Sequence color space |
| `sequenceSettingsChanged.to.fieldType` | `string` |  | progressive, upper_first, lower_first, or unknown |
| `sequenceSettingsChanged.to.height` | `integer` |  | Frame height in pixels |
| `sequenceSettingsChanged.to.pixelAspectRatio` | `number` |  | Pixel aspect ratio |
| `sequenceSettingsChanged.to.videoFrameRate` | `number` |  | Video frame rate in fps |
| `sequenceSettingsChanged.to.width` | `integer` |  | Frame width in pixels |
| `sequenceSettingsMismatch` | `object` |  | Present only when an empty sequence kept settings that differ from the clips; lists only the settings that differ. To match the clip instead, delete the inserted items with [`deleteTrackItems`](#deletetrackitems) and insert again with matchSequenceSettingsToClip: true |
| `sequenceSettingsMismatch.clip` | `object` |  | The clip's settings |
| `sequenceSettingsMismatch.clip.colorSpace` | `string` |  | Sequence color space |
| `sequenceSettingsMismatch.clip.fieldType` | `string` |  | progressive, upper_first, lower_first, or unknown |
| `sequenceSettingsMismatch.clip.height` | `integer` |  | Frame height in pixels |
| `sequenceSettingsMismatch.clip.pixelAspectRatio` | `number` |  | Pixel aspect ratio |
| `sequenceSettingsMismatch.clip.videoFrameRate` | `number` |  | Video frame rate in fps |
| `sequenceSettingsMismatch.clip.width` | `integer` |  | Frame width in pixels |
| `sequenceSettingsMismatch.itemId` | `string` |  | Project item id of the compared clip |
| `sequenceSettingsMismatch.sequence` | `object` |  | Kept sequence settings |
| `sequenceSettingsMismatch.sequence.colorSpace` | `string` |  | Sequence color space |
| `sequenceSettingsMismatch.sequence.fieldType` | `string` |  | progressive, upper_first, lower_first, or unknown |
| `sequenceSettingsMismatch.sequence.height` | `integer` |  | Frame height in pixels |
| `sequenceSettingsMismatch.sequence.pixelAspectRatio` | `number` |  | Pixel aspect ratio |
| `sequenceSettingsMismatch.sequence.videoFrameRate` | `number` |  | Video frame rate in fps |
| `sequenceSettingsMismatch.sequence.width` | `integer` |  | Frame width in pixels |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "insertClipsToSequence",
  "title": "Insert Clips to Sequence",
  "description": "Places one or more clips onto the timeline. startTime: {seconds}, 'append', or 'chain' (default). mode: 'overwrite' (default) or 'insert'. sourceInPoint/sourceOutPoint implement 3-point editing in one call. tracks: target tracks [{trackType,trackIndex}] (0-based, at most one per media type), bypassing the source-track-indicator; only the listed media types are inserted (default: all media types on track 0). Empty sequence whose video settings differ from every inserted video clip's (if any one matches, nothing happens): keeps its settings by default, like the UI's Clip Mismatch dialog, and reports sequenceSettingsMismatch; matchSequenceSettingsToClip: true first changes the sequence to match the clip and reports sequenceSettingsChanged. Returns insertedItems[] per result in the same item shape as getSequenceStructure. Examples: (1) one clip at t=0: {\"agentProjectId\":\"p\",\"sequenceId\":\"s\",\"clips\":[{\"itemId\":\"A\",\"startTime\":{\"seconds\":0}}]} (2) append clip-A then chain clip-B: {\"clips\":[{\"itemId\":\"A\",\"startTime\":\"append\"},{\"itemId\":\"B\"}]} (3) 3-point edit, video only on V2, source 2-8 s at t=5: {\"clips\":[{\"itemId\":\"C\",\"startTime\":{\"seconds\":5},\"sourceInPoint\":{\"seconds\":2},\"sourceOutPoint\":{\"seconds\":8},\"tracks\":[{\"trackType\":\"video\",\"trackIndex\":1}]}]} (4) J-cut, audio 2 s before video: {\"clips\":[{\"itemId\":\"D\",\"startTime\":{\"seconds\":10},\"tracks\":[{\"trackType\":\"audio\",\"trackIndex\":0}]},{\"itemId\":\"D\",\"startTime\":{\"seconds\":12},\"tracks\":[{\"trackType\":\"video\",\"trackIndex\":0}]}]}",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "clips": {
        "description": "Ordered list of clips to insert",
        "items": {
          "properties": {
            "itemId": {
              "description": "Project item id of the clip to insert",
              "type": "string"
            },
            "mode": {
              "description": "Placement mode: overwrite (default) or insert (ripple)",
              "type": "string"
            },
            "sourceInPoint": {
              "description": "Source-media in-point: only this portion of the clip onwards is placed on the timeline. Implements 3-point editing without a separate trimTimelineItems call.",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "sourceOutPoint": {
              "description": "Source-media out-point: the clip is trimmed to end at this source time. Combine with sourceInPoint to insert an exact subrange of the source.",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "startTime": {
              "description": "Exactly one of: [seconds]. Also accepts: string (\"append\" | \"chain\")",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "type": [
                "object",
                "string"
              ]
            },
            "tracks": {
              "description": "Target tracks. At most one per media type. Only the listed media types are inserted; Omit to insert all media types on track 0. ",
              "items": {
                "properties": {
                  "trackIndex": {
                    "description": "Track index (0-based) within its media type",
                    "type": "integer"
                  },
                  "trackType": {
                    "description": "Track media type",
                    "enum": [
                      "video",
                      "audio",
                      "data"
                    ],
                    "type": "string"
                  }
                },
                "required": [
                  "trackType",
                  "trackIndex"
                ],
                "type": "object"
              },
              "type": "array"
            }
          },
          "required": [
            "itemId"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "matchSequenceSettingsToClip": {
        "description": "Default false (keep the sequence settings). If true and the sequence is empty, first changes its settings to match the clips when they differ, as a separate undo step.",
        "type": "boolean"
      },
      "sequenceId": {
        "description": "Project item id of the destination sequence",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "clips"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "results": {
        "description": "Per-clip insertion results in input order (omitted when no clips were inserted)",
        "items": {
          "properties": {
            "error": {
              "description": "Present only when this clip could not be inserted",
              "type": "string"
            },
            "insertedItems": {
              "description": "Inserted timeline items for this input clip; same shape as getSequenceStructure.items (omitted when no items were inserted)",
              "items": {
                "properties": {
                  "cameraIndex": {
                    "description": "Selected camera slot for multicam video clips",
                    "type": "integer"
                  },
                  "clipName": {
                    "description": "Source clip name",
                    "type": "string"
                  },
                  "duration": {
                    "description": "Duration",
                    "properties": {
                      "seconds": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "seconds"
                    ],
                    "type": "object"
                  },
                  "endTime": {
                    "description": "Timeline end",
                    "properties": {
                      "seconds": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "seconds"
                    ],
                    "type": "object"
                  },
                  "linked": {
                    "description": "Whether the item is linked to another track item",
                    "type": "boolean"
                  },
                  "mediaType": {
                    "description": "Track item media type",
                    "enum": [
                      "video",
                      "audio",
                      "data"
                    ],
                    "type": "string"
                  },
                  "muted": {
                    "description": "Whether the item is muted (audio) / enabled (video)",
                    "type": "boolean"
                  },
                  "nodeId": {
                    "description": "Stable runtime id; use to reference this item in other operations",
                    "type": "integer"
                  },
                  "sourceInPoint": {
                    "description": "Source in point",
                    "properties": {
                      "seconds": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "seconds"
                    ],
                    "type": "object"
                  },
                  "sourceOutPoint": {
                    "description": "Source out point",
                    "properties": {
                      "seconds": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "seconds"
                    ],
                    "type": "object"
                  },
                  "startTime": {
                    "description": "Timeline start",
                    "properties": {
                      "seconds": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "seconds"
                    ],
                    "type": "object"
                  },
                  "trackIndex": {
                    "description": "Track index",
                    "type": "integer"
                  },
                  "type": {
                    "description": "What the clip is: clip (media), sequence (nested), multicam, graphic (native; readable with getGraphicsProperties), mogrt, adjustmentLayer or synthetic (matte, bars, ...)",
                    "enum": [
                      "clip",
                      "sequence",
                      "multicam",
                      "graphic",
                      "mogrt",
                      "adjustmentLayer",
                      "synthetic"
                    ],
                    "type": "string"
                  }
                },
                "type": "object"
              },
              "type": "array"
            },
            "itemId": {
              "description": "Echo of input itemId",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "sequenceSettingsChanged": {
        "description": "Present only when the empty sequence's settings were changed to match the clips; lists only the settings that changed",
        "properties": {
          "from": {
            "description": "Sequence settings before the change",
            "properties": {
              "colorSpace": {
                "description": "Sequence color space",
                "type": "string"
              },
              "fieldType": {
                "description": "progressive, upper_first, lower_first, or unknown",
                "type": "string"
              },
              "height": {
                "description": "Frame height in pixels",
                "type": "integer"
              },
              "pixelAspectRatio": {
                "description": "Pixel aspect ratio",
                "type": "number"
              },
              "videoFrameRate": {
                "description": "Video frame rate in fps",
                "type": "number"
              },
              "width": {
                "description": "Frame width in pixels",
                "type": "integer"
              }
            },
            "type": "object"
          },
          "to": {
            "description": "Sequence settings after the change",
            "properties": {
              "colorSpace": {
                "description": "Sequence color space",
                "type": "string"
              },
              "fieldType": {
                "description": "progressive, upper_first, lower_first, or unknown",
                "type": "string"
              },
              "height": {
                "description": "Frame height in pixels",
                "type": "integer"
              },
              "pixelAspectRatio": {
                "description": "Pixel aspect ratio",
                "type": "number"
              },
              "videoFrameRate": {
                "description": "Video frame rate in fps",
                "type": "number"
              },
              "width": {
                "description": "Frame width in pixels",
                "type": "integer"
              }
            },
            "type": "object"
          }
        },
        "type": "object"
      },
      "sequenceSettingsMismatch": {
        "description": "Present only when an empty sequence kept settings that differ from the clips; lists only the settings that differ. To match the clip instead, delete the inserted items with deleteTrackItems and insert again with matchSequenceSettingsToClip: true",
        "properties": {
          "clip": {
            "description": "The clip's settings",
            "properties": {
              "colorSpace": {
                "description": "Sequence color space",
                "type": "string"
              },
              "fieldType": {
                "description": "progressive, upper_first, lower_first, or unknown",
                "type": "string"
              },
              "height": {
                "description": "Frame height in pixels",
                "type": "integer"
              },
              "pixelAspectRatio": {
                "description": "Pixel aspect ratio",
                "type": "number"
              },
              "videoFrameRate": {
                "description": "Video frame rate in fps",
                "type": "number"
              },
              "width": {
                "description": "Frame width in pixels",
                "type": "integer"
              }
            },
            "type": "object"
          },
          "itemId": {
            "description": "Project item id of the compared clip",
            "type": "string"
          },
          "sequence": {
            "description": "Kept sequence settings",
            "properties": {
              "colorSpace": {
                "description": "Sequence color space",
                "type": "string"
              },
              "fieldType": {
                "description": "progressive, upper_first, lower_first, or unknown",
                "type": "string"
              },
              "height": {
                "description": "Frame height in pixels",
                "type": "integer"
              },
              "pixelAspectRatio": {
                "description": "Pixel aspect ratio",
                "type": "number"
              },
              "videoFrameRate": {
                "description": "Video frame rate in fps",
                "type": "number"
              },
              "width": {
                "description": "Frame width in pixels",
                "type": "integer"
              }
            },
            "type": "object"
          }
        },
        "type": "object"
      }
    },
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "overwrite",
      "insert",
      "sequence",
      "append",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### interpretFootage

**Interpret Footage**

> **In plain English:** Not read-only. Annotated as potentially destructive, so it can change the project. It overrides how Premiere interprets project clips, most often to make footage play as slow motion, for example treating 60 fps footage as 24 fps. Only the fields you supply change. It works on the master clips in the project, not on copies placed in the timeline.
>
> **Key inputs:** agentProjectId; clips (each with the clip's ID and the overrides to apply, such as frameRate)

**Official description:** Overrides media interpretation on project clips. Use frameRate to re-interpret footage for slow motion (e.g. 60fps as 24fps). All fields are optional per clip - only supplied fields are changed. Operates on project-level master clips, not timeline instances.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `slow-motion`, `footage`, `framerate`, `interpret`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `clips` | `array<object>` | yes | Clips to modify with per-clip interpretation overrides |
| `clips[].alphaType` | `string` |  | Alpha channel type: 'none', 'straight', or 'premultiplied' |
| `clips[].fieldType` | `string` |  | Field order: 'progressive', 'upperFirst', or 'lowerFirst' |
| `clips[].frameRate` | `number` |  | Interpreted frame rate in fps (e.g. 24.0 to make 60fps footage slow-motion) |
| `clips[].ignoreAlpha` | `boolean` |  | Ignore alpha channel if present |
| `clips[].invertAlpha` | `boolean` |  | Invert alpha channel |
| `clips[].itemId` | `string` | yes | Project item id of the clip |
| `clips[].pixelAspectRatio` | `number` |  | Pixel aspect ratio (1.0 = square pixels) |
| `clips[].removePulldown` | `boolean` |  | Remove 2:3 pulldown |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `results` | `array<object>` |  | Per-clip results in input order (omitted when no clips were processed) |
| `results[].error` | `string` |  | Present only when this clip could not be modified |
| `results[].fieldType` | `string` |  | Applied field type (present when fieldType was set) |
| `results[].frameRate` | `number` |  | Applied frame rate (present when frameRate was set) |
| `results[].itemId` | `string` |  | Echo of input itemId |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "interpretFootage",
  "title": "Interpret Footage",
  "description": "Overrides media interpretation on project clips. Use frameRate to re-interpret footage for slow motion (e.g. 60fps as 24fps). All fields are optional per clip - only supplied fields are changed. Operates on project-level master clips, not timeline instances.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "clips": {
        "description": "Clips to modify with per-clip interpretation overrides",
        "items": {
          "properties": {
            "alphaType": {
              "description": "Alpha channel type: 'none', 'straight', or 'premultiplied'",
              "type": "string"
            },
            "fieldType": {
              "description": "Field order: 'progressive', 'upperFirst', or 'lowerFirst'",
              "type": "string"
            },
            "frameRate": {
              "description": "Interpreted frame rate in fps (e.g. 24.0 to make 60fps footage slow-motion)",
              "type": "number"
            },
            "ignoreAlpha": {
              "description": "Ignore alpha channel if present",
              "type": "boolean"
            },
            "invertAlpha": {
              "description": "Invert alpha channel",
              "type": "boolean"
            },
            "itemId": {
              "description": "Project item id of the clip",
              "type": "string"
            },
            "pixelAspectRatio": {
              "description": "Pixel aspect ratio (1.0 = square pixels)",
              "type": "number"
            },
            "removePulldown": {
              "description": "Remove 2:3 pulldown",
              "type": "boolean"
            }
          },
          "required": [
            "itemId"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "clips"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "results": {
        "description": "Per-clip results in input order (omitted when no clips were processed)",
        "items": {
          "properties": {
            "error": {
              "description": "Present only when this clip could not be modified",
              "type": "string"
            },
            "fieldType": {
              "description": "Applied field type (present when fieldType was set)",
              "type": "string"
            },
            "frameRate": {
              "description": "Applied frame rate (present when frameRate was set)",
              "type": "number"
            },
            "itemId": {
              "description": "Echo of input itemId",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      }
    },
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "slow-motion",
      "footage",
      "framerate",
      "interpret",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### manageMarkers

**Manage Markers**

> **In plain English:** Not read-only. Annotated as potentially destructive, so it can change the sequence. It adds, updates, or removes markers on a sequence. Adding requires a time for each marker, while updating and removing use marker IDs from getMarkers or from earlier add results.
>
> **Key inputs:** sequenceId; action (add, update, or remove); markers (the list of entries, each with a time for adds or a marker ID for updates and removals)

**Official description:** Add, update, or remove sequence-level markers. action: 'add' creates markers (requires time per marker); 'update' modifies existing markers by id (supply fields to change); 'remove' deletes markers by id. Marker ids come from [`getMarkers`](#getmarkers) or from add results.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `add`, `marker`, `delete`, `update`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `action` | `"add"` \| `"update"` \| `"remove"` | yes | 'add', 'update', or 'remove' |
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `markers` | `array<object>` | yes | Array of marker entries to process |
| `markers[].color` | `string` |  | Non-localized marker color name (e.g. Green, Red, Blue, Yellow, Cyan, Magenta, Orange) |
| `markers[].comment` | `string` |  | Marker comment text |
| `markers[].duration` | `object` |  | Marker duration (0 = instant marker, default) |
| `markers[].duration.seconds` | `number` | yes |  |
| `markers[].guid` | `string` |  | Marker id (required for update and remove; ignored for add) |
| `markers[].name` | `string` |  | Marker name |
| `markers[].time` | `object` |  | Marker position (required for add) |
| `markers[].time.seconds` | `number` | yes |  |
| `markers[].type` | `string` |  | Marker type to set (default: 'Comment'). Writable types: Comment, Chapter, Segmentation |
| `sequenceId` | `string` | yes | Project item id of the sequence |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of markers that failed |
| `results` | `array<object>` |  | One result per input marker (omitted when successCount and errorCount are both zero) |
| `results[].error` | `string` |  | Error message if status is 'error' |
| `results[].guid` | `string` |  | Marker id |
| `results[].status` | `string` |  | 'ok' or 'error' |
| `successCount` | `integer` | yes | Number of markers successfully processed |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "manageMarkers",
  "title": "Manage Markers",
  "description": "Add, update, or remove sequence-level markers. action: 'add' creates markers (requires time per marker); 'update' modifies existing markers by id (supply fields to change); 'remove' deletes markers by id. Marker ids come from getMarkers or from add results.",
  "inputSchema": {
    "properties": {
      "action": {
        "description": "'add', 'update', or 'remove'",
        "enum": [
          "add",
          "update",
          "remove"
        ],
        "type": "string"
      },
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "markers": {
        "description": "Array of marker entries to process",
        "items": {
          "properties": {
            "color": {
              "description": "Non-localized marker color name (e.g. Green, Red, Blue, Yellow, Cyan, Magenta, Orange)",
              "type": "string"
            },
            "comment": {
              "description": "Marker comment text",
              "type": "string"
            },
            "duration": {
              "description": "Marker duration (0 = instant marker, default)",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "guid": {
              "description": "Marker id (required for update and remove; ignored for add)",
              "type": "string"
            },
            "name": {
              "description": "Marker name",
              "type": "string"
            },
            "time": {
              "description": "Marker position (required for add)",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "type": {
              "description": "Marker type to set (default: 'Comment'). Writable types: Comment, Chapter, Segmentation",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "sequenceId": {
        "description": "Project item id of the sequence",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "action",
      "markers"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of markers that failed",
        "type": "integer"
      },
      "results": {
        "description": "One result per input marker (omitted when successCount and errorCount are both zero)",
        "items": {
          "properties": {
            "error": {
              "description": "Error message if status is 'error'",
              "type": "string"
            },
            "guid": {
              "description": "Marker id",
              "type": "string"
            },
            "status": {
              "description": "'ok' or 'error'",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of markers successfully processed",
        "type": "integer"
      }
    },
    "required": [
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "add",
      "marker",
      "delete",
      "update",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### moveOrCopyProjectItems

**Move Or Copy Project Items**

> **In plain English:** Not read-only. Annotated as potentially destructive, so it can change the project. It moves clips, bins, or sequences into a different bin, or duplicates them in the same bin under a new name. Moves and copies can be mixed in one call, and the whole batch counts as a single undo step.
>
> **Key inputs:** agentProjectId; items (each with the item ID, copy set to true or false, a destination bin for moves, or a new name for copies)

**Official description:** Moves or duplicates project items (clips, bins, or sequences). Set copy=false (default) to move an item to a different bin (parentId required). Set copy=true to duplicate an item into the same bin with a new name (name required). Mixed move and copy operations are allowed in a single call. All operations execute as a single undo step.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `bin`, `move`, `project`, `copy`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `items` | `array<object>` | yes | Ordered list of items to move or copy |
| `items[].copy` | `boolean` |  | false (default) = move to parentId; true = duplicate into same bin |
| `items[].itemId` | `string` | yes | Project item id to move or copy |
| `items[].name` | `string` |  | Name for the duplicate (required when copy=true) |
| `items[].parentId` | `string` |  | Destination bin id (required when copy=false) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` |  | Number of items that failed |
| `results` | `array<object>` |  | Per-item results in input order |
| `results[].duplicatedItemId` | `string` |  | New item id (copy success only) |
| `results[].error` | `string` |  | Error message (present when status=error) |
| `results[].itemId` | `string` |  | Echo of input itemId |
| `results[].name` | `string` |  | Name of the copy (copy success only) |
| `results[].parentId` | `string` |  | Destination bin id (move success only) |
| `results[].status` | `string` |  | "ok" or "error" |
| `successCount` | `integer` |  | Number of successfully processed items |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "moveOrCopyProjectItems",
  "title": "Move Or Copy Project Items",
  "description": "Moves or duplicates project items (clips, bins, or sequences). Set copy=false (default) to move an item to a different bin (parentId required). Set copy=true to duplicate an item into the same bin with a new name (name required). Mixed move and copy operations are allowed in a single call. All operations execute as a single undo step.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "items": {
        "description": "Ordered list of items to move or copy",
        "items": {
          "properties": {
            "copy": {
              "description": "false (default) = move to parentId; true = duplicate into same bin",
              "type": "boolean"
            },
            "itemId": {
              "description": "Project item id to move or copy",
              "type": "string"
            },
            "name": {
              "description": "Name for the duplicate (required when copy=true)",
              "type": "string"
            },
            "parentId": {
              "description": "Destination bin id (required when copy=false)",
              "type": "string"
            }
          },
          "required": [
            "itemId"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "items"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-item results in input order",
        "items": {
          "properties": {
            "duplicatedItemId": {
              "description": "New item id (copy success only)",
              "type": "string"
            },
            "error": {
              "description": "Error message (present when status=error)",
              "type": "string"
            },
            "itemId": {
              "description": "Echo of input itemId",
              "type": "string"
            },
            "name": {
              "description": "Name of the copy (copy success only)",
              "type": "string"
            },
            "parentId": {
              "description": "Destination bin id (move success only)",
              "type": "string"
            },
            "status": {
              "description": "\"ok\" or \"error\"",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of successfully processed items",
        "type": "integer"
      }
    },
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "bin",
      "move",
      "project",
      "copy",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### moveOrCopyTrackItems

**Move Or Copy Track Items**

> **In plain English:** Moves clips on the timeline to a new time, a different track, a different sequence, or a different project, or duplicates them to those places instead. Use it to reposition a clip or to make copies of clips elsewhere. Moves and copies in the same open project are grouped as one undo step, and linked audio/video partners come along by default. This can change the timeline (it is flagged as potentially destructive), since a move can overwrite clips in its path or push them aside.
>
> **Key inputs:** sequenceId (the source sequence), items (the clips to move or copy), copy (off to move, on to duplicate), where to put them (time offset or target start time, plus target track), overlapMode (overwrite or insert)

**Official description:** Move or copy clip track items on the timeline - temporally, across tracks, and/or to a different sequence or project. Set copy=false (default) to move an item; copy=true to duplicate it. A move requires exactly one destination; a copy supports multiple destinations. All moves and copies landing in the same (open) project execute as a single undoable action, regardless of item/destination count; a destination in a different project uses its own undo step. Use [`getSequenceStructure`](#getsequencestructure) to obtain nodeId values. Per-destination: timeOffset {seconds} or targetStartTime {seconds} for time (seconds); videoTrackDelta/audioTrackDelta/dataTrackDelta for relative track change; targetVideoTrack/targetAudioTrack/targetDataTrack for absolute 0-based track index. linked (default true) includes A/V-linked siblings. A destination fails with track_locked if a moved item's source track or any destination track is locked (copying from a locked track is allowed). overlapMode: 'overwrite' (default) or 'insert' (ripple push).

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `track`, `move`, `copy`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `items` | `array<object>` | yes | Array of items to move or copy |
| `items[].copy` | `boolean` |  | false (default) = move the item; true = copy/duplicate it (keeps original in place) |
| `items[].destinations` | `array<object>` | yes | Where to place the item. Exactly 1 entry when copy=false; 1 or more entries when copy=true |
| `items[].destinations[].agentProjectId` | `string` |  | Destination project id; defaults to the source item's project |
| `items[].destinations[].audioTrackDelta` | `integer` |  | Relative track change for audio component (signed); 0-based |
| `items[].destinations[].dataTrackDelta` | `integer` |  | Relative track change for data (e.g. caption) component (signed); 0-based |
| `items[].destinations[].sequenceId` | `string` |  | Destination sequence id; defaults to the source item's sequence |
| `items[].destinations[].targetAudioTrack` | `integer` |  | Absolute 0-based target track index for audio component |
| `items[].destinations[].targetDataTrack` | `integer` |  | Absolute 0-based target track index for data (e.g. caption) component |
| `items[].destinations[].targetStartTime` | `object` |  | Absolute timeline position |
| `items[].destinations[].targetStartTime.seconds` | `number` | yes |  |
| `items[].destinations[].targetVideoTrack` | `integer` |  | Absolute 0-based target track index for video component |
| `items[].destinations[].timeOffset` | `object` |  | Time offset; positive = forward, negative = backward |
| `items[].destinations[].timeOffset.seconds` | `number` | yes |  |
| `items[].destinations[].videoTrackDelta` | `integer` |  | Relative track change for video component (signed); 0-based |
| `items[].linked` | `boolean` |  | Include A/V-linked siblings in the move/copy (default true) |
| `items[].nodeId` | `integer` | yes | Track item nodeId from [`getSequenceStructure`](#getsequencestructure) |
| `overlapMode` | `"overwrite"` \| `"insert"` |  | overwrite (default): clips under destination are cut; insert: ripple-pushes clips after destination |
| `sequenceId` | `string` | yes | Project item id of the source sequence |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Total destinations that failed across all items |
| `results` | `array<object>` |  | One result per item in input order |
| `results[].destinationResults` | `array<object>` |  | One entry per destination in input order |
| `results[].destinationResults[].error` | `string` |  | Error message when status is 'error' |
| `results[].destinationResults[].placedItems` | `array<object>` |  | Post-placement state; same shape as [`getSequenceStructure`](#getsequencestructure) items |
| `results[].destinationResults[].placedItems[].cameraIndex` | `integer` |  | Selected camera slot for multicam video clips |
| `results[].destinationResults[].placedItems[].clipName` | `string` |  | Source clip name |
| `results[].destinationResults[].placedItems[].duration` | `object` |  | Duration |
| `results[].destinationResults[].placedItems[].duration.seconds` | `number` | yes |  |
| `results[].destinationResults[].placedItems[].endTime` | `object` |  | Timeline end |
| `results[].destinationResults[].placedItems[].endTime.seconds` | `number` | yes |  |
| `results[].destinationResults[].placedItems[].linked` | `boolean` |  | Whether the item is linked to another track item |
| `results[].destinationResults[].placedItems[].mediaType` | `"video"` \| `"audio"` \| `"data"` |  | Track item media type |
| `results[].destinationResults[].placedItems[].muted` | `boolean` |  | Whether the item is muted (audio) / enabled (video) |
| `results[].destinationResults[].placedItems[].nodeId` | `integer` |  | Stable runtime id; use to reference this item in other operations |
| `results[].destinationResults[].placedItems[].sourceInPoint` | `object` |  | Source in point |
| `results[].destinationResults[].placedItems[].sourceInPoint.seconds` | `number` | yes |  |
| `results[].destinationResults[].placedItems[].sourceOutPoint` | `object` |  | Source out point |
| `results[].destinationResults[].placedItems[].sourceOutPoint.seconds` | `number` | yes |  |
| `results[].destinationResults[].placedItems[].startTime` | `object` |  | Timeline start |
| `results[].destinationResults[].placedItems[].startTime.seconds` | `number` | yes |  |
| `results[].destinationResults[].placedItems[].trackIndex` | `integer` |  | Track index |
| `results[].destinationResults[].placedItems[].type` | `"clip"` \| `"sequence"` \| `"multicam"` \| `"graphic"` \| `"mogrt"` \| `"adjustmentLayer"` \| `"synthetic"` |  | What the clip is: clip (media), sequence (nested), multicam, graphic (native; readable with [`getGraphicsProperties`](#getgraphicsproperties)), mogrt, adjustmentLayer or synthetic (matte, bars, ...) |
| `results[].destinationResults[].status` | `string` |  | 'ok' or 'error' |
| `results[].error` | `string` |  | Item-level error (e.g. nodeId not found) |
| `results[].nodeId` | `integer` |  | Echo of input nodeId |
| `results[].status` | `string` |  | 'ok' or 'error' |
| `successCount` | `integer` | yes | Total destinations successfully placed across all items |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "moveOrCopyTrackItems",
  "title": "Move Or Copy Track Items",
  "description": "Move or copy clip track items on the timeline - temporally, across tracks, and/or to a different sequence or project. Set copy=false (default) to move an item; copy=true to duplicate it. A move requires exactly one destination; a copy supports multiple destinations. All moves and copies landing in the same (open) project execute as a single undoable action, regardless of item/destination count; a destination in a different project uses its own undo step. Use getSequenceStructure to obtain nodeId values. Per-destination: timeOffset {seconds} or targetStartTime {seconds} for time (seconds); videoTrackDelta/audioTrackDelta/dataTrackDelta for relative track change; targetVideoTrack/targetAudioTrack/targetDataTrack for absolute 0-based track index. linked (default true) includes A/V-linked siblings. A destination fails with track_locked if a moved item's source track or any destination track is locked (copying from a locked track is allowed). overlapMode: 'overwrite' (default) or 'insert' (ripple push).",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "items": {
        "description": "Array of items to move or copy",
        "items": {
          "properties": {
            "copy": {
              "description": "false (default) = move the item; true = copy/duplicate it (keeps original in place)",
              "type": "boolean"
            },
            "destinations": {
              "description": "Where to place the item. Exactly 1 entry when copy=false; 1 or more entries when copy=true",
              "items": {
                "properties": {
                  "agentProjectId": {
                    "description": "Destination project id; defaults to the source item's project",
                    "type": "string"
                  },
                  "audioTrackDelta": {
                    "description": "Relative track change for audio component (signed); 0-based",
                    "type": "integer"
                  },
                  "dataTrackDelta": {
                    "description": "Relative track change for data (e.g. caption) component (signed); 0-based",
                    "type": "integer"
                  },
                  "sequenceId": {
                    "description": "Destination sequence id; defaults to the source item's sequence",
                    "type": "string"
                  },
                  "targetAudioTrack": {
                    "description": "Absolute 0-based target track index for audio component",
                    "type": "integer"
                  },
                  "targetDataTrack": {
                    "description": "Absolute 0-based target track index for data (e.g. caption) component",
                    "type": "integer"
                  },
                  "targetStartTime": {
                    "description": "Absolute timeline position",
                    "properties": {
                      "seconds": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "seconds"
                    ],
                    "type": "object"
                  },
                  "targetVideoTrack": {
                    "description": "Absolute 0-based target track index for video component",
                    "type": "integer"
                  },
                  "timeOffset": {
                    "description": "Time offset; positive = forward, negative = backward",
                    "properties": {
                      "seconds": {
                        "type": "number"
                      }
                    },
                    "required": [
                      "seconds"
                    ],
                    "type": "object"
                  },
                  "videoTrackDelta": {
                    "description": "Relative track change for video component (signed); 0-based",
                    "type": "integer"
                  }
                },
                "type": "object"
              },
              "type": "array"
            },
            "linked": {
              "description": "Include A/V-linked siblings in the move/copy (default true)",
              "type": "boolean"
            },
            "nodeId": {
              "description": "Track item nodeId from getSequenceStructure",
              "type": "integer"
            }
          },
          "required": [
            "nodeId",
            "destinations"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "overlapMode": {
        "description": "overwrite (default): clips under destination are cut; insert: ripple-pushes clips after destination",
        "enum": [
          "overwrite",
          "insert"
        ],
        "type": "string"
      },
      "sequenceId": {
        "description": "Project item id of the source sequence",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "items"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Total destinations that failed across all items",
        "type": "integer"
      },
      "results": {
        "description": "One result per item in input order",
        "items": {
          "properties": {
            "destinationResults": {
              "description": "One entry per destination in input order",
              "items": {
                "properties": {
                  "error": {
                    "description": "Error message when status is 'error'",
                    "type": "string"
                  },
                  "placedItems": {
                    "description": "Post-placement state; same shape as getSequenceStructure items",
                    "items": {
                      "properties": {
                        "cameraIndex": {
                          "description": "Selected camera slot for multicam video clips",
                          "type": "integer"
                        },
                        "clipName": {
                          "description": "Source clip name",
                          "type": "string"
                        },
                        "duration": {
                          "description": "Duration",
                          "properties": {
                            "seconds": {
                              "type": "number"
                            }
                          },
                          "required": [
                            "seconds"
                          ],
                          "type": "object"
                        },
                        "endTime": {
                          "description": "Timeline end",
                          "properties": {
                            "seconds": {
                              "type": "number"
                            }
                          },
                          "required": [
                            "seconds"
                          ],
                          "type": "object"
                        },
                        "linked": {
                          "description": "Whether the item is linked to another track item",
                          "type": "boolean"
                        },
                        "mediaType": {
                          "description": "Track item media type",
                          "enum": [
                            "video",
                            "audio",
                            "data"
                          ],
                          "type": "string"
                        },
                        "muted": {
                          "description": "Whether the item is muted (audio) / enabled (video)",
                          "type": "boolean"
                        },
                        "nodeId": {
                          "description": "Stable runtime id; use to reference this item in other operations",
                          "type": "integer"
                        },
                        "sourceInPoint": {
                          "description": "Source in point",
                          "properties": {
                            "seconds": {
                              "type": "number"
                            }
                          },
                          "required": [
                            "seconds"
                          ],
                          "type": "object"
                        },
                        "sourceOutPoint": {
                          "description": "Source out point",
                          "properties": {
                            "seconds": {
                              "type": "number"
                            }
                          },
                          "required": [
                            "seconds"
                          ],
                          "type": "object"
                        },
                        "startTime": {
                          "description": "Timeline start",
                          "properties": {
                            "seconds": {
                              "type": "number"
                            }
                          },
                          "required": [
                            "seconds"
                          ],
                          "type": "object"
                        },
                        "trackIndex": {
                          "description": "Track index",
                          "type": "integer"
                        },
                        "type": {
                          "description": "What the clip is: clip (media), sequence (nested), multicam, graphic (native; readable with getGraphicsProperties), mogrt, adjustmentLayer or synthetic (matte, bars, ...)",
                          "enum": [
                            "clip",
                            "sequence",
                            "multicam",
                            "graphic",
                            "mogrt",
                            "adjustmentLayer",
                            "synthetic"
                          ],
                          "type": "string"
                        }
                      },
                      "type": "object"
                    },
                    "type": "array"
                  },
                  "status": {
                    "description": "'ok' or 'error'",
                    "type": "string"
                  }
                },
                "type": "object"
              },
              "type": "array"
            },
            "error": {
              "description": "Item-level error (e.g. nodeId not found)",
              "type": "string"
            },
            "nodeId": {
              "description": "Echo of input nodeId",
              "type": "integer"
            },
            "status": {
              "description": "'ok' or 'error'",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Total destinations successfully placed across all items",
        "type": "integer"
      }
    },
    "required": [
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "track",
      "move",
      "copy",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### razorTrackItems

**Razor Track Items**

> **In plain English:** Cuts clips in two at one or more points on the timeline, like the razor or blade tool. Nothing moves or gets deleted; every clip crossing a given time is split at that time. Use it to split clips before editing out a section or re-timing part of a clip. The cuts are one undo step, but the tool is flagged as potentially destructive because it changes the timeline.
>
> **Key inputs:** sequenceId (the sequence), times (the sequence times to cut at), tracks or mediaType (which tracks to cut, one or the other per entry)

**Official description:** Razor (blade/split) the timeline vertically at one or more sequence times, as a single undoable action. Every track item crossing a requested time is cut into two in place; nothing moves or is removed. mediaType and tracks are mutually exclusive per entry. Per-entry errors don't abort the rest.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `track`, `premiere`, `cut`, `blade`, `split`, `razor`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `sequenceId` | `string` | yes | Project item id of the sequence |
| `times` | `array<object>` | yes | Array of times to cut at; must not be empty |
| `times[].mediaType` | `"video"` \| `"audio"` \| `"data"` |  | Restrict this cut to only one media type of tracks. Omit to razor all tracks at this time. Mutually exclusive with tracks. |
| `times[].time` | `object` | yes | Sequence time to razor at |
| `times[].time.seconds` | `number` | yes |  |
| `times[].tracks` | `array<object>` |  | Restrict this cut to exactly these tracks (e.g. only V1). Omit to razor all tracks (or all tracks of mediaType, if given) at this time. Mutually exclusive with mediaType. |
| `times[].tracks[].trackIndex` | `integer` | yes | Track index (0-based) within its media type |
| `times[].tracks[].trackType` | `"video"` \| `"audio"` \| `"data"` | yes | Track media type |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items that failed |
| `results` | `array<object>` | yes | One result per input time, in input order |
| `results[].cut` | `boolean` |  | Present only on success; true if any track item was cut at this time, false if none crossed it |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `results[].time` | `object` | yes | Echo of input time |
| `results[].time.seconds` | `number` | yes |  |
| `successCount` | `integer` | yes | Number of items processed successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "razorTrackItems",
  "title": "Razor Track Items",
  "description": "Razor (blade/split) the timeline vertically at one or more sequence times, as a single undoable action. Every track item crossing a requested time is cut into two in place; nothing moves or is removed. mediaType and tracks are mutually exclusive per entry. Per-entry errors don't abort the rest.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "sequenceId": {
        "description": "Project item id of the sequence",
        "type": "string"
      },
      "times": {
        "description": "Array of times to cut at; must not be empty",
        "items": {
          "properties": {
            "mediaType": {
              "description": "Restrict this cut to only one media type of tracks. Omit to razor all tracks at this time. Mutually exclusive with tracks.",
              "enum": [
                "video",
                "audio",
                "data"
              ],
              "type": "string"
            },
            "time": {
              "description": "Sequence time to razor at",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "tracks": {
              "description": "Restrict this cut to exactly these tracks (e.g. only V1). Omit to razor all tracks (or all tracks of mediaType, if given) at this time. Mutually exclusive with mediaType.",
              "items": {
                "properties": {
                  "trackIndex": {
                    "description": "Track index (0-based) within its media type",
                    "type": "integer"
                  },
                  "trackType": {
                    "description": "Track media type",
                    "enum": [
                      "video",
                      "audio",
                      "data"
                    ],
                    "type": "string"
                  }
                },
                "required": [
                  "trackType",
                  "trackIndex"
                ],
                "type": "object"
              },
              "type": "array"
            }
          },
          "required": [
            "time"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "times"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "One result per input time, in input order",
        "items": {
          "properties": {
            "cut": {
              "description": "Present only on success; true if any track item was cut at this time, false if none crossed it",
              "type": "boolean"
            },
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            },
            "time": {
              "description": "Echo of input time",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            }
          },
          "required": [
            "time",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items processed successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "track",
      "premiere",
      "cut",
      "blade",
      "split",
      "razor"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### readTextDataFromFile

**Read Text Data from File**

> **In plain English:** Reads the text of a plain UTF-8 text file, such as a subtitle, script, or caption file, given its full path. It is read-only and returns up to 128 KB per call. For longer files, read in pieces by setting a starting point and length, and it reports how much text is left.
>
> **Key inputs:** filePath (full path to the text file), startChar (where to begin, default the start), lengthChar (how much to read, default to the end)

**Official description:** Reads a requested range of up to 128 KB from an existing UTF-8 text file at an absolute path and returns the text content. startChar and lengthChar are measured in Unicode code points; omit them to read from the beginning through the end. remainingChar reports how many code points follow the returned text.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `read`, `text`, `files`, `premiere`

**_meta:** `{"requiresSensitiveApproval": true}`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `filePath` | `string` | yes | Absolute path of the existing UTF-8 text file to read. |
| `lengthChar` | `integer` |  | Number of Unicode code points to read. Defaults to all code points after startChar; encoded output is limited to 128 KB. |
| `startChar` | `integer` |  | Zero-based Unicode code-point index at which to start reading. Defaults to 0. |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `remainingChar` | `integer` |  | Number of Unicode code points after the returned text; omitted when zero. |
| `txtContent` | `string` | yes | UTF-8 text read from the file. |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "readTextDataFromFile",
  "title": "Read Text Data from File",
  "description": "Reads a requested range of up to 128 KB from an existing UTF-8 text file at an absolute path and returns the text content. startChar and lengthChar are measured in Unicode code points; omit them to read from the beginning through the end. remainingChar reports how many code points follow the returned text.",
  "inputSchema": {
    "properties": {
      "filePath": {
        "description": "Absolute path of the existing UTF-8 text file to read.",
        "type": "string"
      },
      "lengthChar": {
        "description": "Number of Unicode code points to read. Defaults to all code points after startChar; encoded output is limited to 128 KB.",
        "type": "integer"
      },
      "startChar": {
        "description": "Zero-based Unicode code-point index at which to start reading. Defaults to 0.",
        "type": "integer"
      }
    },
    "required": [
      "filePath"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "remainingChar": {
        "description": "Number of Unicode code points after the returned text; omitted when zero.",
        "type": "integer"
      },
      "txtContent": {
        "description": "UTF-8 text read from the file.",
        "type": "string"
      }
    },
    "required": [
      "txtContent"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "read",
      "text",
      "files",
      "premiere"
    ],
    "requiresSensitiveApproval": true
  }
}
```

</details>

[↑ Back to contents](#contents)

### removeEffects

**Remove Effects**

> **In plain English:** Removes effects that were applied to a timeline clip or a master clip, all in one undo step, and reports any that could not be removed. Use getAppliedEffects first to find the effect IDs. Some built-in, nested, archived, panner, and special master-clip components cannot be removed. It deletes effects, so it changes the project.
>
> **Key inputs:** effects (IDs of the effects to remove, from getAppliedEffects), sequenceId plus nodeId (for a timeline clip), or itemId (for a master clip)

**Official description:** Remove catalog effects from a timeline or master clip in one undoable batch. Uses componentId from [`getAppliedEffects`](#getappliedeffects)/[`addEffects`](#addeffects) and returns per-effect errors. Intrinsic, nested, archived, panner, and special master-clip components are unsupported.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `effect`, `delete`, `premiere`

*Input constraint:* Exactly one of: [sequenceId, nodeId] or [itemId].

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Project id from [`getOpenProjects`](#getopenprojects) |
| `effects` | `array<object>` | yes | Effects to remove |
| `effects[].componentId` | `integer` | yes | Component ID from [`getAppliedEffects`](#getappliedeffects) or [`addEffects`](#addeffects) |
| `itemId` | `string` |  | Project item id for master clip target |
| `nodeId` | `integer` |  | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure) (requires sequenceId) |
| `sequenceId` | `string` |  | Sequence id for timeline clip target (requires nodeId) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of effects that failed |
| `results` | `array<object>` | yes | Per-effect results |
| `results[].componentId` | `integer` | yes | Component ID addressed by this entry |
| `results[].error` | `string` |  | Error message if this effect failed |
| `results[].status` | `"ok"` \| `"error"` | yes | Per-effect outcome |
| `successCount` | `integer` | yes | Number of effects removed successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "removeEffects",
  "title": "Remove Effects",
  "description": "Remove catalog effects from a timeline or master clip in one undoable batch. Uses componentId from getAppliedEffects/addEffects and returns per-effect errors. Intrinsic, nested, archived, panner, and special master-clip components are unsupported.",
  "inputSchema": {
    "description": "Exactly one of: [sequenceId, nodeId] or [itemId].",
    "properties": {
      "agentProjectId": {
        "description": "Project id from getOpenProjects",
        "type": "string"
      },
      "effects": {
        "description": "Effects to remove",
        "items": {
          "properties": {
            "componentId": {
              "description": "Component ID from getAppliedEffects or addEffects",
              "type": "integer"
            }
          },
          "required": [
            "componentId"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "itemId": {
        "description": "Project item id for master clip target",
        "type": "string"
      },
      "nodeId": {
        "description": "Track-item nodeId from getSequenceStructure (requires sequenceId)",
        "type": "integer"
      },
      "sequenceId": {
        "description": "Sequence id for timeline clip target (requires nodeId)",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "effects"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of effects that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-effect results",
        "items": {
          "properties": {
            "componentId": {
              "description": "Component ID addressed by this entry",
              "type": "integer"
            },
            "error": {
              "description": "Error message if this effect failed",
              "type": "string"
            },
            "status": {
              "description": "Per-effect outcome",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            }
          },
          "required": [
            "componentId",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of effects removed successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "effect",
      "delete",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### removeTransitions

**Remove Transitions**

> **In plain English:** Removes one or more transitions, such as cross dissolves, from the timeline in a single undo step. Use it to clear transitions out of a sequence. It deletes things from the timeline, so it is flagged as potentially destructive.
>
> **Key inputs:** sequenceId (the sequence), nodeIds (node IDs of the transitions to remove)

**Official description:** Remove one or more transitions from the timeline, as a single undoable action.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `transition`, `delete`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `nodeIds` | `array<integer>` | yes | One or more transition-item nodeIds |
| `sequenceId` | `string` | yes | Project item id of the sequence |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items that failed |
| `results` | `array<object>` | yes | Per-item results in request order |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].nodeId` | `integer` | yes | Echo of input nodeId |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `successCount` | `integer` | yes | Number of items processed successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "removeTransitions",
  "title": "Remove Transitions",
  "description": "Remove one or more transitions from the timeline, as a single undoable action.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "nodeIds": {
        "description": "One or more transition-item nodeIds",
        "items": {
          "description": "Stable runtime id of a transition track item",
          "type": "integer"
        },
        "type": "array"
      },
      "sequenceId": {
        "description": "Project item id of the sequence",
        "type": "string"
      }
    },
    "required": [
      "sequenceId",
      "nodeIds",
      "agentProjectId"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-item results in request order",
        "items": {
          "properties": {
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "nodeId": {
              "description": "Echo of input nodeId",
              "type": "integer"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            }
          },
          "required": [
            "nodeId",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items processed successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "transition",
      "delete",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### renameProjectItems

**Rename Project Items**

> **In plain English:** Renames items in the project panel by their IDs. Every new name is checked first, and then all the renames are applied together as one action. It changes names in the project, so it is flagged as potentially destructive.
>
> **Key inputs:** items (a list of item ID and new name pairs)

**Official description:** Renames project items by id. Provide items: [{itemId, name}, ...]. All entries are validated first, then renamed as one action.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `bin`, `rename`, `project`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `items` | `array<object>` | yes | Items to rename |
| `items[].itemId` | `string` | yes | Project item id |
| `items[].name` | `string` | yes | New item name |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items that failed (currently always 0) |
| `results` | `array<object>` | yes | Applied rename operations, one row per item |
| `results[].error` | `string` |  | Error message if this rename failed |
| `results[].itemId` | `string` | yes | Stable project item id; pass to [`getClipMetadata`](#getclipmetadata), moveProjectItems, etc. |
| `results[].name` | `string` | yes | Item display name |
| `results[].status` | `"ok"` \| `"error"` | yes | Per-item outcome |
| `successCount` | `integer` | yes | Number of items renamed |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "renameProjectItems",
  "title": "Rename Project Items",
  "description": "Renames project items by id. Provide items: [{itemId, name}, ...]. All entries are validated first, then renamed as one action.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "items": {
        "description": "Items to rename",
        "items": {
          "properties": {
            "itemId": {
              "description": "Project item id",
              "type": "string"
            },
            "name": {
              "description": "New item name",
              "type": "string"
            }
          },
          "required": [
            "itemId",
            "name"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "items"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed (currently always 0)",
        "type": "integer"
      },
      "results": {
        "description": "Applied rename operations, one row per item",
        "items": {
          "properties": {
            "error": {
              "description": "Error message if this rename failed",
              "type": "string"
            },
            "itemId": {
              "description": "Stable project item id; pass to getClipMetadata, moveProjectItems, etc.",
              "type": "string"
            },
            "name": {
              "description": "Item display name",
              "type": "string"
            },
            "status": {
              "description": "Per-item outcome",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            }
          },
          "required": [
            "itemId",
            "name",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items renamed",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "bin",
      "rename",
      "project",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### renderFrame

**Render Frame**

> **In plain English:** Renders a single still frame from a sequence (the full composite at that moment) or from a clip (its raw source footage) and returns it as an image. It is read-only and does not export anything. Use it to visually check a moment in the edit without exporting the whole sequence. Default size is 640 by 360 and the maximum is 1568 pixels.
>
> **Key inputs:** itemId (the sequence or clip), time (the moment to render), width and height (optional output size)

**Official description:** Renders a video frame from a sequence or clip at a given time and returns a PNG image for visual inspection. For sequences the composite timeline frame is rendered. For clip items the raw source media frame is rendered. Returns a base64-encoded lossless PNG plus metadata (time, dimensions).

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `thumbnail`, `frame`, `render`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `height` | `integer` |  | Output height in pixels (default: 360, max: 1568). If omitted, calculated from source aspect ratio |
| `itemId` | `string` | yes | Project item id of the sequence or clip to render a frame from |
| `time` | `object` | yes | Time at which to render the frame |
| `time.seconds` | `number` | yes |  |
| `width` | `integer` |  | Output width in pixels (default: 640, max: 1568) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `format` | `string` | yes | MIME type of the returned image (always "image/png") |
| `height` | `integer` | yes | Rendered frame height in pixels |
| `time` | `object` | yes | Actual render time (rounded to ms) |
| `time.seconds` | `number` | yes |  |
| `width` | `integer` | yes | Rendered frame width in pixels |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "renderFrame",
  "title": "Render Frame",
  "description": "Renders a video frame from a sequence or clip at a given time and returns a PNG image for visual inspection. For sequences the composite timeline frame is rendered. For clip items the raw source media frame is rendered. Returns a base64-encoded lossless PNG plus metadata (time, dimensions).",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "height": {
        "description": "Output height in pixels (default: 360, max: 1568). If omitted, calculated from source aspect ratio",
        "type": "integer"
      },
      "itemId": {
        "description": "Project item id of the sequence or clip to render a frame from",
        "type": "string"
      },
      "time": {
        "description": "Time at which to render the frame",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      },
      "width": {
        "description": "Output width in pixels (default: 640, max: 1568)",
        "type": "integer"
      }
    },
    "required": [
      "agentProjectId",
      "itemId",
      "time"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "format": {
        "description": "MIME type of the returned image (always \"image/png\")",
        "type": "string"
      },
      "height": {
        "description": "Rendered frame height in pixels",
        "type": "integer"
      },
      "time": {
        "description": "Actual render time (rounded to ms)",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      },
      "width": {
        "description": "Rendered frame width in pixels",
        "type": "integer"
      }
    },
    "required": [
      "time",
      "width",
      "height",
      "format"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "thumbnail",
      "frame",
      "render",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### setColorManagementSettings

**Set Color Management Settings**

> **In plain English:** Changes the color management settings for several targets at once, covering sequence clips, source clips, and the sequence itself. Changing a master clip affects every instance of that clip. Each request can succeed or fail on its own, and the successful ones form one undo step. Use getColorManagementSettings first to check what can be edited and what the current settings are.
>
> **Key inputs:** requests (a list of color management changes, each naming its target and the settings to set)

**Official description:** Sets Sequence Clip, Source Clip, and Sequence-level color management for multiple targets. `masterClip` edits affect every instance. Requests fail independently, and successful writes form one undo step. Use [`getColorManagementSettings`](#getcolormanagementsettings) to inspect editability and resulting state.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `clip`, `color`, `sequence`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `requests` | `array<object>` | yes | Non-empty color management requests |
| `requests[].applyToAllInstances` | `boolean` |  | For type "clip", also apply Sequence Clip settings to other instances in the sequence. With no settings blocks, copies the target's current settings. Does not affect masterClip. |
| `requests[].clip` | `object` |  | Sequence Clip settings; type "clip" only |
| `requests[].clip.inputGamutCompression` | `object` |  |  |
| `requests[].clip.inputGamutCompression.method` | `string` | yes | Gamut compression method: None, Luminance Preserving, Saturation Preserving, Luminance and Saturation Preserving. Requires input gamut wider than the working color space. |
| `requests[].clip.inputToneMapping` | `object` |  |  |
| `requests[].clip.inputToneMapping.exposure` | `number` |  | Stops; requires a method other than None |
| `requests[].clip.inputToneMapping.highlightSaturation` | `number` |  | Highlight Saturation; requires a method other than None |
| `requests[].clip.inputToneMapping.knee` | `number` |  | Knee; requires Hue Preservation |
| `requests[].clip.inputToneMapping.method` | `string` |  | Tone mapping method: None, By Channel, Hue Preservation, Max RGB. Requires input dynamic range wider than the working color space. |
| `requests[].itemId` | `string` |  | Master clip project itemId; required for type "masterClip" |
| `requests[].masterClip` | `object` |  | Source Clip settings |
| `requests[].masterClip.inputLUT` | `string` |  | Available Input LUT name or id; "None" clears it |
| `requests[].masterClip.overrideMediaColorSpace` | `string` |  | Override media color space: ACEScct, Apple Log/Rec. 2020, Apple Log2/Wide Gamut, ARRI LogC3/Wide Gamut3, ARRI LogC4/Wide Gamut4, Canon Log/Cinema Gamut, Canon Log2/Cinema Gamut, Canon Log3/Cinema Gamut, DCDM X'Y'Z', DJI D-Log/D-Gamut, Fuji F-Log/Rec. 2020, Fuji F-Log2/F-GamutC, Fuji F-Log2/Rec. 2020, Leica L-Log/Rec. 2020, Nikon N-Log/Rec2020, P3-D65 HLG, P3-D65 PQ, Panasonic V-Log/V-Gamut, Rec. 2020, Rec. 2020 (Scene), Rec. 2100 HLG, Rec. 2100 HLG (Scene), Rec. 2100 PQ, Rec. 2100 PQ (Scene), Rec. 601 (NTSC), Rec. 601 (PAL), Rec. 709, Rec. 709 (Scene), Red Log3G10/Wide Gamut, Sony S-Log/S-Gamut, Sony S-Log2/S-Gamut, Sony S-Log3/S-Gamut3, Sony S-Log3/S-Gamut3.Cine, sRGB. Mutually exclusive with useMediaColorSpace. |
| `requests[].masterClip.preserveRGB` | `boolean` |  | Preserve RGB; disables input color management |
| `requests[].masterClip.useMediaColorSpace` | `boolean` |  | True uses the media color space and clears any override |
| `requests[].nodeId` | `integer` |  | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure); required for type "clip" |
| `requests[].sequence` | `object` |  | Sequence-level settings; type "sequence" only Exactly one of: [colorSetupPreset] or [outputColorSpace] or [outputPeakLuminance] or [workingColorSpace] or [inputToneMappingEnabled] or [inputGamutCompressionEnabled] or [applyInverseToneMappingEnabled] or [graphicsWhiteOverride] or [colorSpaceAwareEffects] or [outputToneMapping] or [outputGamutCompression]. |
| `requests[].sequence.applyInverseToneMappingEnabled` | `boolean` |  | Apply Inverse Tone Mapping enabled |
| `requests[].sequence.colorSetupPreset` | `string` |  | Color Setup preset: Direct Rec. 709 (SDR), Direct HLG (HDR), Direct PQ (HDR), Wide Gamut (Tone Mapped), Wide Gamut (Minimal Tone Mapping), Wide Gamut (No Tone Mapping), Disable Color Management |
| `requests[].sequence.colorSpaceAwareEffects` | `string` |  | Color Space Aware Effects: sameAsProject, Enabled, Disabled |
| `requests[].sequence.graphicsWhiteOverride` | `string` |  | Graphics White override: sameAsProject, 100 (63% HLG, 51% PQ), 203 (75% HLG, 58% PQ), 300 (81% HLG, 62% PQ) |
| `requests[].sequence.inputGamutCompressionEnabled` | `boolean` |  | Input Gamut Compression enabled |
| `requests[].sequence.inputToneMappingEnabled` | `boolean` |  | Input Tone Mapping enabled |
| `requests[].sequence.outputColorSpace` | `string` |  | Output color space: Rec. 709, Rec. 2020, Rec. 2100 HLG, Rec. 2100 PQ |
| `requests[].sequence.outputGamutCompression` | `object` |  |  |
| `requests[].sequence.outputGamutCompression.method` | `string` | yes | Gamut compression method: None, Luminance Preserving, Saturation Preserving, Luminance and Saturation Preserving |
| `requests[].sequence.outputPeakLuminance` | `integer` |  | Output peak luminance (nits): 100, 300, 600, 1000, 2000, 4000, 10000 |
| `requests[].sequence.outputToneMapping` | `object` |  |  |
| `requests[].sequence.outputToneMapping.highlightSaturation` | `number` |  | Highlight Saturation; requires a method |
| `requests[].sequence.outputToneMapping.knee` | `number` |  | Knee; requires Hue Preservation |
| `requests[].sequence.outputToneMapping.method` | `string` |  | Tone mapping method: None, By Channel, Hue Preservation, Max RGB |
| `requests[].sequence.workingColorSpace` | `string` |  | Working color space: Rec. 709, Rec. 2100 HLG, Rec. 2100 PQ, ACEScct |
| `requests[].sequenceId` | `string` |  | Required for type "clip" or "sequence" |
| `requests[].type` | `"clip"` \| `"masterClip"` \| `"sequence"` | yes | "clip" accepts clip and/or masterClip settings; "masterClip" accepts masterClip settings only; "sequence" accepts sequence settings |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `results` | `array<object>` | yes | Results in request order |
| `results[].applied` | `boolean` | yes | Whether the request succeeded |
| `results[].error` | `string` |  | Failure reason when applied=false |
| `results[].itemId` | `string` |  | Requested itemId |
| `results[].nodeId` | `integer` |  | Requested nodeId |
| `results[].sequenceId` | `string` |  | Requested sequenceId |
| `results[].type` | `string` |  | Requested target type |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "setColorManagementSettings",
  "title": "Set Color Management Settings",
  "description": "Sets Sequence Clip, Source Clip, and Sequence-level color management for multiple targets. `masterClip` edits affect every instance. Requests fail independently, and successful writes form one undo step. Use getColorManagementSettings to inspect editability and resulting state.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "requests": {
        "description": "Non-empty color management requests",
        "items": {
          "properties": {
            "applyToAllInstances": {
              "description": "For type \"clip\", also apply Sequence Clip settings to other instances in the sequence. With no settings blocks, copies the target's current settings. Does not affect masterClip.",
              "type": "boolean"
            },
            "clip": {
              "description": "Sequence Clip settings; type \"clip\" only",
              "properties": {
                "inputGamutCompression": {
                  "properties": {
                    "method": {
                      "description": "Gamut compression method: None, Luminance Preserving, Saturation Preserving, Luminance and Saturation Preserving. Requires input gamut wider than the working color space.",
                      "type": "string"
                    }
                  },
                  "required": [
                    "method"
                  ],
                  "type": "object"
                },
                "inputToneMapping": {
                  "properties": {
                    "exposure": {
                      "description": "Stops; requires a method other than None",
                      "type": "number"
                    },
                    "highlightSaturation": {
                      "description": "Highlight Saturation; requires a method other than None",
                      "type": "number"
                    },
                    "knee": {
                      "description": "Knee; requires Hue Preservation",
                      "type": "number"
                    },
                    "method": {
                      "description": "Tone mapping method: None, By Channel, Hue Preservation, Max RGB. Requires input dynamic range wider than the working color space.",
                      "type": "string"
                    }
                  },
                  "type": "object"
                }
              },
              "type": "object"
            },
            "itemId": {
              "description": "Master clip project itemId; required for type \"masterClip\"",
              "type": "string"
            },
            "masterClip": {
              "description": "Source Clip settings",
              "properties": {
                "inputLUT": {
                  "description": "Available Input LUT name or id; \"None\" clears it",
                  "type": "string"
                },
                "overrideMediaColorSpace": {
                  "description": "Override media color space: ACEScct, Apple Log/Rec. 2020, Apple Log2/Wide Gamut, ARRI LogC3/Wide Gamut3, ARRI LogC4/Wide Gamut4, Canon Log/Cinema Gamut, Canon Log2/Cinema Gamut, Canon Log3/Cinema Gamut, DCDM X'Y'Z', DJI D-Log/D-Gamut, Fuji F-Log/Rec. 2020, Fuji F-Log2/F-GamutC, Fuji F-Log2/Rec. 2020, Leica L-Log/Rec. 2020, Nikon N-Log/Rec2020, P3-D65 HLG, P3-D65 PQ, Panasonic V-Log/V-Gamut, Rec. 2020, Rec. 2020 (Scene), Rec. 2100 HLG, Rec. 2100 HLG (Scene), Rec. 2100 PQ, Rec. 2100 PQ (Scene), Rec. 601 (NTSC), Rec. 601 (PAL), Rec. 709, Rec. 709 (Scene), Red Log3G10/Wide Gamut, Sony S-Log/S-Gamut, Sony S-Log2/S-Gamut, Sony S-Log3/S-Gamut3, Sony S-Log3/S-Gamut3.Cine, sRGB. Mutually exclusive with useMediaColorSpace.",
                  "type": "string"
                },
                "preserveRGB": {
                  "description": "Preserve RGB; disables input color management",
                  "type": "boolean"
                },
                "useMediaColorSpace": {
                  "description": "True uses the media color space and clears any override",
                  "type": "boolean"
                }
              },
              "type": "object"
            },
            "nodeId": {
              "description": "Track-item nodeId from getSequenceStructure; required for type \"clip\"",
              "type": "integer"
            },
            "sequence": {
              "description": "Sequence-level settings; type \"sequence\" only Exactly one of: [colorSetupPreset] or [outputColorSpace] or [outputPeakLuminance] or [workingColorSpace] or [inputToneMappingEnabled] or [inputGamutCompressionEnabled] or [applyInverseToneMappingEnabled] or [graphicsWhiteOverride] or [colorSpaceAwareEffects] or [outputToneMapping] or [outputGamutCompression].",
              "properties": {
                "applyInverseToneMappingEnabled": {
                  "description": "Apply Inverse Tone Mapping enabled",
                  "type": "boolean"
                },
                "colorSetupPreset": {
                  "description": "Color Setup preset: Direct Rec. 709 (SDR), Direct HLG (HDR), Direct PQ (HDR), Wide Gamut (Tone Mapped), Wide Gamut (Minimal Tone Mapping), Wide Gamut (No Tone Mapping), Disable Color Management",
                  "type": "string"
                },
                "colorSpaceAwareEffects": {
                  "description": "Color Space Aware Effects: sameAsProject, Enabled, Disabled",
                  "type": "string"
                },
                "graphicsWhiteOverride": {
                  "description": "Graphics White override: sameAsProject, 100 (63% HLG, 51% PQ), 203 (75% HLG, 58% PQ), 300 (81% HLG, 62% PQ)",
                  "type": "string"
                },
                "inputGamutCompressionEnabled": {
                  "description": "Input Gamut Compression enabled",
                  "type": "boolean"
                },
                "inputToneMappingEnabled": {
                  "description": "Input Tone Mapping enabled",
                  "type": "boolean"
                },
                "outputColorSpace": {
                  "description": "Output color space: Rec. 709, Rec. 2020, Rec. 2100 HLG, Rec. 2100 PQ",
                  "type": "string"
                },
                "outputGamutCompression": {
                  "properties": {
                    "method": {
                      "description": "Gamut compression method: None, Luminance Preserving, Saturation Preserving, Luminance and Saturation Preserving",
                      "type": "string"
                    }
                  },
                  "required": [
                    "method"
                  ],
                  "type": "object"
                },
                "outputPeakLuminance": {
                  "description": "Output peak luminance (nits): 100, 300, 600, 1000, 2000, 4000, 10000",
                  "type": "integer"
                },
                "outputToneMapping": {
                  "properties": {
                    "highlightSaturation": {
                      "description": "Highlight Saturation; requires a method",
                      "type": "number"
                    },
                    "knee": {
                      "description": "Knee; requires Hue Preservation",
                      "type": "number"
                    },
                    "method": {
                      "description": "Tone mapping method: None, By Channel, Hue Preservation, Max RGB",
                      "type": "string"
                    }
                  },
                  "type": "object"
                },
                "workingColorSpace": {
                  "description": "Working color space: Rec. 709, Rec. 2100 HLG, Rec. 2100 PQ, ACEScct",
                  "type": "string"
                }
              },
              "type": "object"
            },
            "sequenceId": {
              "description": "Required for type \"clip\" or \"sequence\"",
              "type": "string"
            },
            "type": {
              "description": "\"clip\" accepts clip and/or masterClip settings; \"masterClip\" accepts masterClip settings only; \"sequence\" accepts sequence settings",
              "enum": [
                "clip",
                "masterClip",
                "sequence"
              ],
              "type": "string"
            }
          },
          "required": [
            "type"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "requests"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "results": {
        "description": "Results in request order",
        "items": {
          "properties": {
            "applied": {
              "description": "Whether the request succeeded",
              "type": "boolean"
            },
            "error": {
              "description": "Failure reason when applied=false",
              "type": "string"
            },
            "itemId": {
              "description": "Requested itemId",
              "type": "string"
            },
            "nodeId": {
              "description": "Requested nodeId",
              "type": "integer"
            },
            "sequenceId": {
              "description": "Requested sequenceId",
              "type": "string"
            },
            "type": {
              "description": "Requested target type",
              "type": "string"
            }
          },
          "required": [
            "applied"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "results"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "clip",
      "color",
      "sequence",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### setEffectParameters

**Set Effect Parameters**

> **In plain English:** Changes the parameter values of existing effects and/or turns effects on or off (bypass) without a full removal. Each entry needs at least one of a parameter change or an on/off change. It edits the effects on a clip, so it is flagged as potentially destructive. Use getEffectParams or getAppliedEffects to find the effects and their current values.
>
> **Key inputs:** effects (the effects to update, each with its new parameter values and/or enabled state), sequenceId plus nodeId (for a timeline clip), or itemId (for a master clip)

**Official description:** Write parameter values and/or toggle the enabled (bypass) state on one or more existing effect components; each entry needs at least one of params/enabled.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `set`, `parameter`, `effect`, `muted`, `premiere`

*Input constraint:* Exactly one of: [sequenceId, nodeId] or [itemId].

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Project id from [`getOpenProjects`](#getopenprojects) |
| `effects` | `array<object>` | yes | Effects to update |
| `effects[].componentId` | `integer` | yes | Component ID from [`getAppliedEffects`](#getappliedeffects) or [`addEffects`](#addeffects) |
| `effects[].enabled` | `boolean` |  | true to enable (clear isBypassed), false to disable (set isBypassed) |
| `effects[].params` | `array<object>` |  | Parameter values to set |
| `effects[].params[].paramIndex` | `integer` | yes | Zero-based param index from [`getEffectParams`](#geteffectparams) |
| `effects[].params[].value` | `number \| boolean \| object` | yes | One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType "object"); its keys depend on the specific parameter and are shown by that param's value in [`getEffectParams`](#geteffectparams) (e.g. {x, y} point, {r, g, b, a} color) |
| `itemId` | `string` |  | Project item id for master clip target |
| `nodeId` | `integer` |  | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure) (requires sequenceId) |
| `sequenceId` | `string` |  | Sequence id for timeline clip target (requires nodeId) |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of entries that failed |
| `results` | `array<object>` | yes | Per-effect results |
| `results[].componentId` | `integer` | yes | Component ID addressed by this entry |
| `results[].enabled` | `boolean` |  | Echoed enabled state, if it was set |
| `results[].error` | `string` |  | Error message if this entry failed |
| `results[].status` | `"ok"` \| `"error"` | yes | Per-effect outcome |
| `successCount` | `integer` | yes | Number of entries applied successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "setEffectParameters",
  "title": "Set Effect Parameters",
  "description": "Write parameter values and/or toggle the enabled (bypass) state on one or more existing effect components; each entry needs at least one of params/enabled.",
  "inputSchema": {
    "description": "Exactly one of: [sequenceId, nodeId] or [itemId].",
    "properties": {
      "agentProjectId": {
        "description": "Project id from getOpenProjects",
        "type": "string"
      },
      "effects": {
        "description": "Effects to update",
        "items": {
          "properties": {
            "componentId": {
              "description": "Component ID from getAppliedEffects or addEffects",
              "type": "integer"
            },
            "enabled": {
              "description": "true to enable (clear isBypassed), false to disable (set isBypassed)",
              "type": "boolean"
            },
            "params": {
              "description": "Parameter values to set",
              "items": {
                "properties": {
                  "paramIndex": {
                    "description": "Zero-based param index from getEffectParams",
                    "type": "integer"
                  },
                  "value": {
                    "description": "One of: Numeric value (float/int params), or Boolean value (bool params), or Structured value as an object (valueType \"object\"); its keys depend on the specific parameter and are shown by that param's value in getEffectParams (e.g. {x, y} point, {r, g, b, a} color)",
                    "type": [
                      "number",
                      "boolean",
                      "object"
                    ]
                  }
                },
                "required": [
                  "paramIndex",
                  "value"
                ],
                "type": "object"
              },
              "type": "array"
            }
          },
          "required": [
            "componentId"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "itemId": {
        "description": "Project item id for master clip target",
        "type": "string"
      },
      "nodeId": {
        "description": "Track-item nodeId from getSequenceStructure (requires sequenceId)",
        "type": "integer"
      },
      "sequenceId": {
        "description": "Sequence id for timeline clip target (requires nodeId)",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "effects"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of entries that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-effect results",
        "items": {
          "properties": {
            "componentId": {
              "description": "Component ID addressed by this entry",
              "type": "integer"
            },
            "enabled": {
              "description": "Echoed enabled state, if it was set",
              "type": "boolean"
            },
            "error": {
              "description": "Error message if this entry failed",
              "type": "string"
            },
            "status": {
              "description": "Per-effect outcome",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            }
          },
          "required": [
            "componentId",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of entries applied successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "set",
      "parameter",
      "effect",
      "muted",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### setGraphicsProperties

**Set Graphics Properties**

> **In plain English:** Changes the text, style, and layout of native text layers in a graphic. Values you give are set exactly, replacing the current ones. Use getGraphicsProperties first to find the layer IDs. One call can make up to 100 separate edits. It changes the graphic, so it is flagged as potentially destructive.
>
> **Key inputs:** sequenceId (the sequence), edits (a list of text layer changes, each identifying its layer by node ID and component ID and giving the new text or style values)

**Official description:** Set text, style and layout properties of native text layers by the nodeId and componentId returned by [`getGraphicsProperties`](#getgraphicsproperties). Values are absolute.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `batch`, `update`, `premiere`, `clip`, `visual`, `text`, `sequence`

**_meta:** `{"valueCategory": "Clip Editing"}`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `edits` | `array<object>` | yes | One to 100 independent text-layer edits |
| `edits[].componentId` | `integer` | yes | Text layer |
| `edits[].nodeId` | `integer` | yes | Graphic track item |
| `edits[].params` | `object` | yes | Values to set; supply at least one, omitted values stay unchanged |
| `edits[].params.layout` | `object` |  |  |
| `edits[].params.layout.box` | `object` |  | Paragraph box size in pixels, both positive; paragraph text only |
| `edits[].params.layout.box.height` | `number` | yes | Height |
| `edits[].params.layout.box.width` | `number` | yes | Width |
| `edits[].params.layout.horizontalAlignment` | `"left"` \| `"center"` \| `"right"` |  | Horizontal paragraph alignment |
| `edits[].params.layout.position` | `object` |  | Layer position; x and y normalized from 0 through 1 |
| `edits[].params.layout.position.x` | `number` | yes | Horizontal |
| `edits[].params.layout.position.y` | `number` | yes | Vertical |
| `edits[].params.layout.verticalAlignment` | `"top"` \| `"center"` \| `"bottom"` |  | Vertical text alignment |
| `edits[].params.style` | `object` |  |  |
| `edits[].params.style.bold` | `boolean` |  | Faux bold |
| `edits[].params.style.fill` | `object` |  |  |
| `edits[].params.style.fill.color` | `string` |  | Solid fill color, #RRGGBB |
| `edits[].params.style.fill.visible` | `boolean` |  | Whether the text fill is visible |
| `edits[].params.style.font` | `string` |  | Native font name |
| `edits[].params.style.fontSize` | `number` |  | Font size in points, from 1 through 1600 |
| `edits[].params.style.italic` | `boolean` |  | Faux italic |
| `edits[].params.text` | `string` |  | Replacement text for the whole layer; rejected when the layer has mixed styles |
| `sequenceId` | `string` | yes | Project item id of the sequence |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items that failed |
| `results` | `array<object>` | yes | Per-edit results in request order; nodeId and componentId echo the request |
| `results[].boundingBox` | `object` |  | The layer's bounds after the edit, normalized to the sequence frame |
| `results[].boundingBox.height` | `number` | yes | Height |
| `results[].boundingBox.width` | `number` | yes | Width |
| `results[].boundingBox.x` | `number` | yes | Left edge |
| `results[].boundingBox.y` | `number` | yes | Top edge |
| `results[].componentId` | `integer` | yes | Text layer |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].errorCode` | `"invalid_request"` \| `"duplicate_target"` \| `"graphic_not_found"` \| `"not_a_graphic"` \| `"source_graphic_unsupported"` \| `"graphic_track_locked"` \| `"text_layer_not_found"` \| `"mixed_styles"` \| `"box_requires_paragraph_text"` \| `"decode_failed"` \| `"internal_error"` |  | Error code when status is error |
| `results[].index` | `integer` | yes | Zero-based input index |
| `results[].nodeId` | `integer` | yes | Graphic track item |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `successCount` | `integer` | yes | Number of items processed successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "setGraphicsProperties",
  "title": "Set Graphics Properties",
  "description": "Set text, style and layout properties of native text layers by the nodeId and componentId returned by getGraphicsProperties. Values are absolute.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "edits": {
        "description": "One to 100 independent text-layer edits",
        "items": {
          "properties": {
            "componentId": {
              "description": "Text layer",
              "type": "integer"
            },
            "nodeId": {
              "description": "Graphic track item",
              "type": "integer"
            },
            "params": {
              "description": "Values to set; supply at least one, omitted values stay unchanged",
              "properties": {
                "layout": {
                  "properties": {
                    "box": {
                      "description": "Paragraph box size in pixels, both positive; paragraph text only",
                      "properties": {
                        "height": {
                          "description": "Height",
                          "type": "number"
                        },
                        "width": {
                          "description": "Width",
                          "type": "number"
                        }
                      },
                      "required": [
                        "width",
                        "height"
                      ],
                      "type": "object"
                    },
                    "horizontalAlignment": {
                      "description": "Horizontal paragraph alignment",
                      "enum": [
                        "left",
                        "center",
                        "right"
                      ],
                      "type": "string"
                    },
                    "position": {
                      "description": "Layer position; x and y normalized from 0 through 1",
                      "properties": {
                        "x": {
                          "description": "Horizontal",
                          "type": "number"
                        },
                        "y": {
                          "description": "Vertical",
                          "type": "number"
                        }
                      },
                      "required": [
                        "x",
                        "y"
                      ],
                      "type": "object"
                    },
                    "verticalAlignment": {
                      "description": "Vertical text alignment",
                      "enum": [
                        "top",
                        "center",
                        "bottom"
                      ],
                      "type": "string"
                    }
                  },
                  "type": "object"
                },
                "style": {
                  "properties": {
                    "bold": {
                      "description": "Faux bold",
                      "type": "boolean"
                    },
                    "fill": {
                      "properties": {
                        "color": {
                          "description": "Solid fill color, #RRGGBB",
                          "type": "string"
                        },
                        "visible": {
                          "description": "Whether the text fill is visible",
                          "type": "boolean"
                        }
                      },
                      "type": "object"
                    },
                    "font": {
                      "description": "Native font name",
                      "type": "string"
                    },
                    "fontSize": {
                      "description": "Font size in points, from 1 through 1600",
                      "type": "number"
                    },
                    "italic": {
                      "description": "Faux italic",
                      "type": "boolean"
                    }
                  },
                  "type": "object"
                },
                "text": {
                  "description": "Replacement text for the whole layer; rejected when the layer has mixed styles",
                  "type": "string"
                }
              },
              "type": "object"
            }
          },
          "required": [
            "componentId",
            "params",
            "nodeId"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "sequenceId": {
        "description": "Project item id of the sequence",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "edits"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-edit results in request order; nodeId and componentId echo the request",
        "items": {
          "properties": {
            "boundingBox": {
              "description": "The layer's bounds after the edit, normalized to the sequence frame",
              "properties": {
                "height": {
                  "description": "Height",
                  "type": "number"
                },
                "width": {
                  "description": "Width",
                  "type": "number"
                },
                "x": {
                  "description": "Left edge",
                  "type": "number"
                },
                "y": {
                  "description": "Top edge",
                  "type": "number"
                }
              },
              "required": [
                "x",
                "y",
                "width",
                "height"
              ],
              "type": "object"
            },
            "componentId": {
              "description": "Text layer",
              "type": "integer"
            },
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "errorCode": {
              "description": "Error code when status is error",
              "enum": [
                "invalid_request",
                "duplicate_target",
                "graphic_not_found",
                "not_a_graphic",
                "source_graphic_unsupported",
                "graphic_track_locked",
                "text_layer_not_found",
                "mixed_styles",
                "box_requires_paragraph_text",
                "decode_failed",
                "internal_error"
              ],
              "type": "string"
            },
            "index": {
              "description": "Zero-based input index",
              "type": "integer"
            },
            "nodeId": {
              "description": "Graphic track item",
              "type": "integer"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            }
          },
          "required": [
            "index",
            "nodeId",
            "componentId",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items processed successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "batch",
      "update",
      "premiere",
      "clip",
      "visual",
      "text",
      "sequence"
    ],
    "valueCategory": "Clip Editing"
  }
}
```

</details>

[↑ Back to contents](#contents)

### setInOutPoints

**Set In/Out Points**

> **In plain English:** Sets or clears the In and Out marks on clips and sequences. It does not trim or delete anything. All edits in one call are committed as a single undo step. Use it to mark a range for export or for a later edit. It changes the marks, so it is flagged as potentially destructive.
>
> **Key inputs:** requests (each with the item ID, an action such as setIn, setOut, setInOut, clearIn, clearOut, or clearInOut, and the in and out times)

**Official description:** Sets or clears In/Out marks on clips and sequences. Provide requests: [{itemId, action, inPoint?, outPoint?}, ...] where action is setIn|setOut|setInOut|clearIn|clearOut|clearInOut. Does not trim or delete track items.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `set`, `range`, `clip`, `sequence`, `premiere`

**_meta:** `{"valueCategory": "Clip Editing"}`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `requests` | `array<object>` | yes | Edits to apply; all are committed as one undo step |
| `requests[].action` | `"setIn"` \| `"setOut"` \| `"setInOut"` \| `"clearIn"` \| `"clearOut"` \| `"clearInOut"` | yes | Edit to apply |
| `requests[].inPoint` | `object` |  | In point; required by setIn and setInOut |
| `requests[].inPoint.seconds` | `number` | yes |  |
| `requests[].itemId` | `string` | yes | Project item id of a clip or sequence |
| `requests[].outPoint` | `object` |  | Out point; required by setOut and setInOut |
| `requests[].outPoint.seconds` | `number` | yes |  |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items that failed |
| `results` | `array<object>` | yes | Per-item results in request order |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].inPoint` | `object` |  | In point; omitted when unset |
| `results[].inPoint.seconds` | `number` | yes |  |
| `results[].itemId` | `string` | yes | Project item id, echoed from the request |
| `results[].outPoint` | `object` |  | Out point; omitted when unset |
| `results[].outPoint.seconds` | `number` | yes |  |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `results[].type` | `"clip"` \| `"sequence"` |  | Kind of item; absent on an error row |
| `successCount` | `integer` | yes | Number of items processed successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "setInOutPoints",
  "title": "Set In/Out Points",
  "description": "Sets or clears In/Out marks on clips and sequences. Provide requests: [{itemId, action, inPoint?, outPoint?}, ...] where action is setIn|setOut|setInOut|clearIn|clearOut|clearInOut. Does not trim or delete track items.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "requests": {
        "description": "Edits to apply; all are committed as one undo step",
        "items": {
          "properties": {
            "action": {
              "description": "Edit to apply",
              "enum": [
                "setIn",
                "setOut",
                "setInOut",
                "clearIn",
                "clearOut",
                "clearInOut"
              ],
              "type": "string"
            },
            "inPoint": {
              "description": "In point; required by setIn and setInOut",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "itemId": {
              "description": "Project item id of a clip or sequence",
              "type": "string"
            },
            "outPoint": {
              "description": "Out point; required by setOut and setInOut",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            }
          },
          "required": [
            "itemId",
            "action"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "requests"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "Per-item results in request order",
        "items": {
          "properties": {
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "inPoint": {
              "description": "In point; omitted when unset",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "itemId": {
              "description": "Project item id, echoed from the request",
              "type": "string"
            },
            "outPoint": {
              "description": "Out point; omitted when unset",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            },
            "type": {
              "description": "Kind of item; absent on an error row",
              "enum": [
                "clip",
                "sequence"
              ],
              "type": "string"
            }
          },
          "required": [
            "itemId",
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items processed successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "set",
      "range",
      "clip",
      "sequence",
      "premiere"
    ],
    "valueCategory": "Clip Editing"
  }
}
```

</details>

[↑ Back to contents](#contents)

### setLabelColors

**Set Label Colors**

> **In plain English:** Sets the color label on project items or on timeline clips. Pick a color by its number from 0 to 15 or by its name, such as Violet or Yellow. Names are matched case-insensitively and respect any custom label names the user has set. It changes labels, so it is flagged as potentially destructive.
>
> **Key inputs:** items (each with a target, either a project item ID or a sequence ID plus node ID, and a color by index or by name)

**Official description:** Sets the label color on project items or specific timeline clip track items. Provide either itemId for a project item target, or sequenceId plus nodeId for a timeline target from [`getSequenceStructure`](#getsequencestructure). Provide either a colorIndex (0-15) or a colorLabel name per item. Default color names by index: 0=Violet, 1=Iris, 2=Caribbean, 3=Lavender, 4=Cerulean, 5=Forest, 6=Rose, 7=Mango, 8=Purple, 9=Blue, 10=Teal, 11=Magenta, 12=Tan, 13=Green, 14=Brown, 15=Yellow. Names are resolved case-insensitively and respect user-customized label names.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `set`, `color`, `label`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `items` | `array<object>` | yes | Targets to label. Invalid entries are reported per-item in the results array. Valid entries should provide either itemId or sequenceId plus nodeId, and either colorIndex or colorLabel. |
| `items[].color` | `object` |  | Exactly one of: [colorIndex] or [colorLabel]. |
| `items[].color.colorIndex` | `number` |  | Label color index 0-15 |
| `items[].color.colorLabel` | `string` |  | Label color name, e.g. 'Violet' |
| `items[].itemId` | `string` |  | Project item ID target (clips, bins, sequences) |
| `items[].nodeId` | `integer` |  | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure) for a timeline target |
| `items[].sequenceId` | `string` |  | Sequence ID for a timeline clip track-item target |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `results` | `array<object>` |  | Per-item results in input order (omitted when no items were modified) |
| `results[].colorIndex` | `number` |  | Applied color index |
| `results[].colorLabel` | `string` |  | Applied color label name |
| `results[].error` | `string` |  | Present only when this item could not be modified |
| `results[].itemId` | `string` |  | Project item ID when the target was a project item |
| `results[].nodeId` | `integer` |  | Track-item nodeId when the target was a timeline track item |
| `results[].sequenceId` | `string` |  | Sequence ID when the target was a timeline track item |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "setLabelColors",
  "title": "Set Label Colors",
  "description": "Sets the label color on project items or specific timeline clip track items. Provide either itemId for a project item target, or sequenceId plus nodeId for a timeline target from getSequenceStructure. Provide either a colorIndex (0-15) or a colorLabel name per item. Default color names by index: 0=Violet, 1=Iris, 2=Caribbean, 3=Lavender, 4=Cerulean, 5=Forest, 6=Rose, 7=Mango, 8=Purple, 9=Blue, 10=Teal, 11=Magenta, 12=Tan, 13=Green, 14=Brown, 15=Yellow. Names are resolved case-insensitively and respect user-customized label names.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "items": {
        "description": "Targets to label. Invalid entries are reported per-item in the results array. Valid entries should provide either itemId or sequenceId plus nodeId, and either colorIndex or colorLabel.",
        "items": {
          "properties": {
            "color": {
              "description": "Exactly one of: [colorIndex] or [colorLabel].",
              "properties": {
                "colorIndex": {
                  "description": "Label color index 0-15",
                  "type": "number"
                },
                "colorLabel": {
                  "description": "Label color name, e.g. 'Violet'",
                  "type": "string"
                }
              },
              "type": "object"
            },
            "itemId": {
              "description": "Project item ID target (clips, bins, sequences)",
              "type": "string"
            },
            "nodeId": {
              "description": "Track-item nodeId from getSequenceStructure for a timeline target",
              "type": "integer"
            },
            "sequenceId": {
              "description": "Sequence ID for a timeline clip track-item target",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "items"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "results": {
        "description": "Per-item results in input order (omitted when no items were modified)",
        "items": {
          "properties": {
            "colorIndex": {
              "description": "Applied color index",
              "type": "number"
            },
            "colorLabel": {
              "description": "Applied color label name",
              "type": "string"
            },
            "error": {
              "description": "Present only when this item could not be modified",
              "type": "string"
            },
            "itemId": {
              "description": "Project item ID when the target was a project item",
              "type": "string"
            },
            "nodeId": {
              "description": "Track-item nodeId when the target was a timeline track item",
              "type": "integer"
            },
            "sequenceId": {
              "description": "Sequence ID when the target was a timeline track item",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      }
    },
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "set",
      "color",
      "label",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### setTrackItemProperties

**Set Track Item Properties**

> **In plain English:** Changes properties of individual timeline clips without touching the source item in the project panel. You can rename a clip as shown on the timeline, set its color label, mute it, or change which camera is active on a multicam clip. To switch cameras at certain times, razor the clip at those times first, then set the camera on the later pieces. It changes the timeline, so it is flagged as potentially destructive.
>
> **Key inputs:** items (each with sequenceId, nodeId, and at least one of name, color, muted, or cameraIndex; cameraIndex is zero-based, so camera 1 in the UI is 0)

**Official description:** Sets per-instance properties on timeline clip track items (independent of the source project item). Target each item by sequenceId + nodeId from [`getSequenceStructure`](#getsequencestructure), with at least one property: name (clip name shown in the timeline), color ({colorIndex 0-15} or {colorLabel name}), muted, or cameraIndex (zero-based camera slot, multicam video clips only; camera 1 in the UI is cameraIndex 0). Camera changes affect only the targeted video instance, not linked audio or the source sequence, and require an unlocked track. To switch cameras at specific sequence times, first use [`razorTrackItems`](#razortrackitems) on the target video track, reread [`getSequenceStructure`](#getsequencestructure) for fresh segment nodeIds, then set cameraIndex on the segments after those times. This preserves nested multicam content and leaves audio unchanged. Read current cameraIndex with [`getSequenceStructure`](#getsequencestructure). Default color names by index: 0=Violet, 1=Iris, 2=Caribbean, 3=Lavender, 4=Cerulean, 5=Forest, 6=Rose, 7=Mango, 8=Purple, 9=Blue, 10=Teal, 11=Magenta, 12=Tan, 13=Green, 14=Brown, 15=Yellow (case-insensitive; user-customized label names are respected). Read current values with [`getTrackItemProperties`](#gettrackitemproperties).

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `set`, `track`, `muted`, `properties`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `items` | `array<object>` | yes | Track items to modify; each needs sequenceId, nodeId, and at least one of name/color/muted/cameraIndex. Invalid items are reported per-item in results, not fatal; no properties are applied to an item with an invalid cameraIndex. |
| `items[].cameraIndex` | `integer` |  | Nonnegative, zero-based camera slot for a multicam video clip; camera 1 is index 0. Does not change linked audio. Read back with [`getSequenceStructure`](#getsequencestructure). |
| `items[].color` | `object` |  | Exactly one of: [colorIndex] or [colorLabel]. |
| `items[].color.colorIndex` | `number` |  | Label color index 0-15 |
| `items[].color.colorLabel` | `string` |  | Label color name, e.g. 'Forest' |
| `items[].muted` | `boolean` |  | Mute state of the track item |
| `items[].name` | `string` |  | Per-instance clip name override shown in the timeline |
| `items[].nodeId` | `integer` |  | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure) |
| `items[].sequenceId` | `string` |  | Sequence ID containing the track item |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `results` | `array<object>` | yes | Per-item results in input order |
| `results[].cameraIndex` | `integer` |  | Requested zero-based camera slot; applied when this item has no error |
| `results[].colorIndex` | `number` |  | Applied color index; only when color was set |
| `results[].colorLabel` | `string` |  | Applied color label name; only when color was set |
| `results[].error` | `string` |  | Present only when this item could not be modified |
| `results[].muted` | `boolean` |  | Applied mute state; only when muted was set |
| `results[].name` | `string` |  | Applied clip name; only when name was set |
| `results[].nodeId` | `integer` | yes | nodeId of the target track item |
| `results[].sequenceId` | `string` | yes | Sequence ID of the target track item |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "setTrackItemProperties",
  "title": "Set Track Item Properties",
  "description": "Sets per-instance properties on timeline clip track items (independent of the source project item). Target each item by sequenceId + nodeId from getSequenceStructure, with at least one property: name (clip name shown in the timeline), color ({colorIndex 0-15} or {colorLabel name}), muted, or cameraIndex (zero-based camera slot, multicam video clips only; camera 1 in the UI is cameraIndex 0). Camera changes affect only the targeted video instance, not linked audio or the source sequence, and require an unlocked track. To switch cameras at specific sequence times, first use razorTrackItems on the target video track, reread getSequenceStructure for fresh segment nodeIds, then set cameraIndex on the segments after those times. This preserves nested multicam content and leaves audio unchanged. Read current cameraIndex with getSequenceStructure. Default color names by index: 0=Violet, 1=Iris, 2=Caribbean, 3=Lavender, 4=Cerulean, 5=Forest, 6=Rose, 7=Mango, 8=Purple, 9=Blue, 10=Teal, 11=Magenta, 12=Tan, 13=Green, 14=Brown, 15=Yellow (case-insensitive; user-customized label names are respected). Read current values with getTrackItemProperties.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "items": {
        "description": "Track items to modify; each needs sequenceId, nodeId, and at least one of name/color/muted/cameraIndex. Invalid items are reported per-item in results, not fatal; no properties are applied to an item with an invalid cameraIndex.",
        "items": {
          "properties": {
            "cameraIndex": {
              "description": "Nonnegative, zero-based camera slot for a multicam video clip; camera 1 is index 0. Does not change linked audio. Read back with getSequenceStructure.",
              "minimum": 0,
              "type": "integer"
            },
            "color": {
              "description": "Exactly one of: [colorIndex] or [colorLabel].",
              "properties": {
                "colorIndex": {
                  "description": "Label color index 0-15",
                  "type": "number"
                },
                "colorLabel": {
                  "description": "Label color name, e.g. 'Forest'",
                  "type": "string"
                }
              },
              "type": "object"
            },
            "muted": {
              "description": "Mute state of the track item",
              "type": "boolean"
            },
            "name": {
              "description": "Per-instance clip name override shown in the timeline",
              "type": "string"
            },
            "nodeId": {
              "description": "Track-item nodeId from getSequenceStructure",
              "type": "integer"
            },
            "sequenceId": {
              "description": "Sequence ID containing the track item",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "agentProjectId",
      "items"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "results": {
        "description": "Per-item results in input order",
        "items": {
          "properties": {
            "cameraIndex": {
              "description": "Requested zero-based camera slot; applied when this item has no error",
              "type": "integer"
            },
            "colorIndex": {
              "description": "Applied color index; only when color was set",
              "type": "number"
            },
            "colorLabel": {
              "description": "Applied color label name; only when color was set",
              "type": "string"
            },
            "error": {
              "description": "Present only when this item could not be modified",
              "type": "string"
            },
            "muted": {
              "description": "Applied mute state; only when muted was set",
              "type": "boolean"
            },
            "name": {
              "description": "Applied clip name; only when name was set",
              "type": "string"
            },
            "nodeId": {
              "description": "nodeId of the target track item",
              "type": "integer"
            },
            "sequenceId": {
              "description": "Sequence ID of the target track item",
              "type": "string"
            }
          },
          "required": [
            "sequenceId",
            "nodeId"
          ],
          "type": "object"
        },
        "type": "array"
      }
    },
    "required": [
      "results"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "set",
      "track",
      "muted",
      "properties",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### trackMask

**Track Mask**

> **In plain English:** Tracks a mask across the frames of a clip so it follows a moving subject. The default is bidirectional, which covers the whole clip. If the result reports success, trust it and do not render frames to check. Do not re-run it to extend a partial span unless the user asks. It changes the mask data, so it is flagged as potentially destructive.
>
> **Key inputs:** sequenceId plus nodeId (the clip), componentIndex (the mask's index from getMasks or createMask), time (where to start tracking, default is the playhead), direction (default bidirectional)

**Official description:** Track a mask across clip frames. Use bidirectional for the whole clip. On success, trust the result; do not render frames to verify. A partial span can be intentional; don't re-run trackMask to extend coverage unless asked.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `track`, `masks`, `selection`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `componentIndex` | `integer` | yes | The mask's componentIndex from [`getMasks`](#getmasks)/[`createMask`](#createmask) |
| `direction` | `"bidirectional"` \| `"forward"` \| `"backward"` |  | Tracking direction; defaults to bidirectional |
| `nodeId` | `integer` | yes | Track-item nodeId from [`getSequenceStructure`](#getsequencestructure) |
| `parentComponentId` | `integer` |  | Top-level host componentId; omit both parent fields for an unassigned mask |
| `parentComponentPath` | `array<integer>` |  | Host component id path from [`getMasks`](#getmasks); preferred for nested hosts |
| `sequenceId` | `string` | yes | Sequence id containing the clip |
| `time` | `object` |  | Sequence time to track from; omit to use the current playhead |
| `time.seconds` | `number` | yes |  |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `trackedFrom` | `object` | yes | Tracked span start (clip) |
| `trackedFrom.seconds` | `number` | yes |  |
| `trackedTo` | `object` | yes | Tracked span end (clip) |
| `trackedTo.seconds` | `number` | yes |  |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "trackMask",
  "title": "Track Mask",
  "description": "Track a mask across clip frames. Use bidirectional for the whole clip. On success, trust the result; do not render frames to verify. A partial span can be intentional; don't re-run trackMask to extend coverage unless asked.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "componentIndex": {
        "description": "The mask's componentIndex from getMasks/createMask",
        "type": "integer"
      },
      "direction": {
        "description": "Tracking direction; defaults to bidirectional",
        "enum": [
          "bidirectional",
          "forward",
          "backward"
        ],
        "type": "string"
      },
      "nodeId": {
        "description": "Track-item nodeId from getSequenceStructure",
        "type": "integer"
      },
      "parentComponentId": {
        "description": "Top-level host componentId; omit both parent fields for an unassigned mask",
        "type": "integer"
      },
      "parentComponentPath": {
        "description": "Host component id path from getMasks; preferred for nested hosts",
        "items": {
          "description": "Component id",
          "type": "integer"
        },
        "type": "array"
      },
      "sequenceId": {
        "description": "Sequence id containing the clip",
        "type": "string"
      },
      "time": {
        "description": "Sequence time to track from; omit to use the current playhead",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "nodeId",
      "componentIndex"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "trackedFrom": {
        "description": "Tracked span start (clip)",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      },
      "trackedTo": {
        "description": "Tracked span end (clip)",
        "properties": {
          "seconds": {
            "type": "number"
          }
        },
        "required": [
          "seconds"
        ],
        "type": "object"
      }
    },
    "required": [
      "trackedFrom",
      "trackedTo"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "track",
      "masks",
      "selection",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### trimTrackItems

**Trim Track Items**

> **In plain English:** Adjusts where a clip starts and ends on the timeline by changing its in and out points. The default overwrite trim changes only that clip's edges, while ripple mode also shifts the clips that follow it. Linked audio and video are trimmed too by default. Trims in one call are checked against the original state, so chain dependent trims in separate calls. It changes the timeline, so it is flagged as potentially destructive.
>
> **Key inputs:** sequenceId (the sequence), items (each with a new start time as the in point and/or a new end time as the out point), ripple (true to shift later clips, default false), trimLinked (default true)

**Official description:** Adjust track item in/out points: newStartTime = in-point, newEndTime = out-point ripple=false (default): overwrite trim - only the trimmed item's bounds change. ripple=true: downstream items shift. trimLinked (default true) trims A/V siblings. Trims in one call validate against ORIGINAL state; chain trims with separate calls. Valid trims execute as one undoable action; per-item errors don't abort others. 'Fully blocked': cannot move even one frame - causes: adjacent collision (ripple=false), source exhausted, or sub-frame delta rounds to zero (touching an edge is allowed). Frame snapping is silent; actual times appear in the success entry.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `ripple`, `track`, `trim`, `premiere`

**_meta:** `{"valueCategory": "Clip Editing"}`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `agentProjectId` | `string` | yes | Target project id from [`getOpenProjects`](#getopenprojects) |
| `items` | `array<object>` | yes | Array of trim descriptors; at least one of newStartTime/newEndTime per item |
| `items[].newEndTime` | `object` |  | Desired new end position in sequence (tail trim) |
| `items[].newEndTime.seconds` | `number` | yes |  |
| `items[].newStartTime` | `object` |  | Desired new start position in sequence (head trim) |
| `items[].newStartTime.seconds` | `number` | yes |  |
| `items[].nodeId` | `integer` | yes | Track item nodeId from [`getSequenceStructure`](#getsequencestructure) |
| `items[].trimLinked` | `boolean` |  | Trim A/V-linked sibling together (default true) |
| `ripple` | `boolean` |  | false (default) = overwrite trim; true = ripple trim (shifts subsequent track items) |
| `sequenceId` | `string` | yes | Project item id of the sequence |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `errorCount` | `integer` | yes | Number of items that failed |
| `results` | `array<object>` | yes | One result per input item, in input order. ok rows carry the trimmed track item's new bounds; error rows carry only nodeId and error |
| `results[].cameraIndex` | `integer` |  | Selected camera slot for multicam video clips |
| `results[].clipName` | `string` |  | Source clip name |
| `results[].duration` | `object` |  | Duration |
| `results[].duration.seconds` | `number` | yes |  |
| `results[].endTime` | `object` |  | Timeline end |
| `results[].endTime.seconds` | `number` | yes |  |
| `results[].error` | `string` |  | Error message when status is error |
| `results[].linked` | `boolean` |  | Whether the item is linked to another track item |
| `results[].mediaType` | `"video"` \| `"audio"` \| `"data"` |  | Track item media type |
| `results[].muted` | `boolean` |  | Whether the item is muted (audio) / enabled (video) |
| `results[].nodeId` | `integer` |  | Stable runtime id; use to reference this item in other operations |
| `results[].sourceInPoint` | `object` |  | Source in point |
| `results[].sourceInPoint.seconds` | `number` | yes |  |
| `results[].sourceOutPoint` | `object` |  | Source out point |
| `results[].sourceOutPoint.seconds` | `number` | yes |  |
| `results[].startTime` | `object` |  | Timeline start |
| `results[].startTime.seconds` | `number` | yes |  |
| `results[].status` | `"ok"` \| `"error"` | yes | ok or error |
| `results[].trackIndex` | `integer` |  | Track index |
| `results[].type` | `"clip"` \| `"sequence"` \| `"multicam"` \| `"graphic"` \| `"mogrt"` \| `"adjustmentLayer"` \| `"synthetic"` |  | What the clip is: clip (media), sequence (nested), multicam, graphic (native; readable with [`getGraphicsProperties`](#getgraphicsproperties)), mogrt, adjustmentLayer or synthetic (matte, bars, ...) |
| `successCount` | `integer` | yes | Number of items processed successfully |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "trimTrackItems",
  "title": "Trim Track Items",
  "description": "Adjust track item in/out points: newStartTime = in-point, newEndTime = out-point ripple=false (default): overwrite trim - only the trimmed item's bounds change. ripple=true: downstream items shift. trimLinked (default true) trims A/V siblings. Trims in one call validate against ORIGINAL state; chain trims with separate calls. Valid trims execute as one undoable action; per-item errors don't abort others. 'Fully blocked': cannot move even one frame - causes: adjacent collision (ripple=false), source exhausted, or sub-frame delta rounds to zero (touching an edge is allowed). Frame snapping is silent; actual times appear in the success entry.",
  "inputSchema": {
    "properties": {
      "agentProjectId": {
        "description": "Target project id from getOpenProjects",
        "type": "string"
      },
      "items": {
        "description": "Array of trim descriptors; at least one of newStartTime/newEndTime per item",
        "items": {
          "description": "At least one of: [newStartTime] or [newEndTime].",
          "properties": {
            "newEndTime": {
              "description": "Desired new end position in sequence (tail trim)",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "newStartTime": {
              "description": "Desired new start position in sequence (head trim)",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "nodeId": {
              "description": "Track item nodeId from getSequenceStructure",
              "type": "integer"
            },
            "trimLinked": {
              "description": "Trim A/V-linked sibling together (default true)",
              "type": "boolean"
            }
          },
          "required": [
            "nodeId"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "ripple": {
        "description": "false (default) = overwrite trim; true = ripple trim (shifts subsequent track items)",
        "type": "boolean"
      },
      "sequenceId": {
        "description": "Project item id of the sequence",
        "type": "string"
      }
    },
    "required": [
      "agentProjectId",
      "sequenceId",
      "items"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "errorCount": {
        "description": "Number of items that failed",
        "type": "integer"
      },
      "results": {
        "description": "One result per input item, in input order. ok rows carry the trimmed track item's new bounds; error rows carry only nodeId and error",
        "items": {
          "properties": {
            "cameraIndex": {
              "description": "Selected camera slot for multicam video clips",
              "type": "integer"
            },
            "clipName": {
              "description": "Source clip name",
              "type": "string"
            },
            "duration": {
              "description": "Duration",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "endTime": {
              "description": "Timeline end",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "error": {
              "description": "Error message when status is error",
              "type": "string"
            },
            "linked": {
              "description": "Whether the item is linked to another track item",
              "type": "boolean"
            },
            "mediaType": {
              "description": "Track item media type",
              "enum": [
                "video",
                "audio",
                "data"
              ],
              "type": "string"
            },
            "muted": {
              "description": "Whether the item is muted (audio) / enabled (video)",
              "type": "boolean"
            },
            "nodeId": {
              "description": "Stable runtime id; use to reference this item in other operations",
              "type": "integer"
            },
            "sourceInPoint": {
              "description": "Source in point",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "sourceOutPoint": {
              "description": "Source out point",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "startTime": {
              "description": "Timeline start",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "status": {
              "description": "ok or error",
              "enum": [
                "ok",
                "error"
              ],
              "type": "string"
            },
            "trackIndex": {
              "description": "Track index",
              "type": "integer"
            },
            "type": {
              "description": "What the clip is: clip (media), sequence (nested), multicam, graphic (native; readable with getGraphicsProperties), mogrt, adjustmentLayer or synthetic (matte, bars, ...)",
              "enum": [
                "clip",
                "sequence",
                "multicam",
                "graphic",
                "mogrt",
                "adjustmentLayer",
                "synthetic"
              ],
              "type": "string"
            }
          },
          "required": [
            "status"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "successCount": {
        "description": "Number of items processed successfully",
        "type": "integer"
      }
    },
    "required": [
      "results",
      "successCount",
      "errorCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "ripple",
      "track",
      "trim",
      "premiere"
    ],
    "valueCategory": "Clip Editing"
  }
}
```

</details>

[↑ Back to contents](#contents)

### universalSearch

**Universal Search**

> **In plain English:** Searches the whole project for footage or moments by what is seen, heard, said, marked, or tagged in metadata. Visual and audio search match by meaning, so describe the scene or sound in plain English. It is read-only and changes nothing. If the results say analysis is incomplete, tell the user that some clips were not searched.
>
> **Key inputs:** query (the search text, or a filter that limits the search to one agent such as visual, audio, transcript, marker, or metadata)

**Official description:** Search your whole project for specific footage, clips, or moments - by visual content, sound, spoken words, markers, or metadata. The query type is always the top-level key (TEXT, FIELD, FILTER, JOIN, or MERGE), never a 'type' property. TEXT broadcasts to all agents; use FILTER to target one: HSL.UniversalSearchAgentAdobeOneVisual, HSL.UniversalSearchAgentAudio, HSL.UniversalSearchAgentTranscript, HSL.UniversalSearchAgentMarker, HSL.UniversalSearchAgentMetadata. Visual and audio agents match by meaning via embeddings, not keywords; describe the scene or sound in plain English. Example: {"FILTER":{"agents":["HSL.UniversalSearchAgentAdobeOneVisual"],"query":{"TEXT":{"text":"person walking a dog on a beach at sunset"}}}} If analysisCoverage is 'incomplete', tell the user unanalyzed clips were not searched.

**Annotations:** `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`

**Keywords:** `audio`, `content`, `footage`, `text`, `visual`, `search`, `universal`, `clip`, `premiere`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | `object` | yes | Search query object. Exactly one top-level key must be present: TEXT, FIELD, FILTER, JOIN, or MERGE. Exactly one of: [TEXT] or [FIELD] or [FILTER] or [JOIN] or [MERGE]. |
| `query.FIELD` | `object` |  | Structured property search. Only agents that support field queries respond (primarily metadata and marker agents). |
| `query.FIELD.fieldSpecs` | `array<object>` | yes | One or more field match conditions |
| `query.FIELD.fieldSpecs[].content` | `string` | yes | Value to match |
| `query.FIELD.fieldSpecs[].operator` | `"CONTAINS"` \| `"EQUALS"` \| `"STARTS_WITH"` \| `"ENDS_WITH"` | yes | How content is matched against the field value |
| `query.FIELD.fieldSpecs[].property` | `string` | yes | Property name - e.g. Column.Intrinsic.Name, Column.UserAdded.Description |
| `query.FIELD.fieldSpecs[].schema` | `string` | yes | Metadata schema URI - e.g. http://ns.adobe.com/premierePrivateProjectMetaData/1.0/ |
| `query.FIELD.operator` | `"AND"` \| `"OR"` | yes | How to combine multiple fieldSpecs: AND = all must match, OR = any must match |
| `query.FILTER` | `object` |  | Routes a subquery to a subset of agents. Exactly one of 'agents' or 'disallowAgents' must be present. |
| `query.FILTER.agents` | `array<string>` |  | Allowlist: only these agents run the subquery. Mutually exclusive with disallowAgents. |
| `query.FILTER.disallowAgents` | `array<string>` |  | Blocklist: all agents except these run the subquery. Mutually exclusive with agents. |
| `query.FILTER.query` | `object` | yes | A nested query node - same structure as the top-level query (TEXT / FIELD / FILTER / JOIN / MERGE). |
| `query.JOIN` | `object` |  | Returns left results that have a matching right result. Use 'join' paths to match on raw payload fields; omit 'join' for universal entity identity matching. |
| `query.JOIN.join` | `array<array>` |  | Join paths. ALL paths must produce equal values in at least one right result for a left result to be included. Usable raw payload keys: projectGUID, projectItemNodeID, markerGUID. Omit (or use [["*"]]) to match on universal entity identity. |
| `query.JOIN.left` | `object` | yes | A nested query node - same structure as the top-level query (TEXT / FIELD / FILTER / JOIN / MERGE). |
| `query.JOIN.right` | `object` | yes | A nested query node - same structure as the top-level query (TEXT / FIELD / FILTER / JOIN / MERGE). |
| `query.MERGE` | `object` |  | Union of results from multiple subqueries. No deduplication or filtering is applied. |
| `query.MERGE.queries` | `array<object>` | yes | Subqueries whose results are combined without deduplication. Result order is non-deterministic. |
| `query.TEXT` | `object` |  | Free-text search broadcast to all agents (metadata, transcript, visual, audio, marker). |
| `query.TEXT.text` | `string` | yes | Search phrase broadcast to all agents that support free-text search |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `analysisCoverage` | `array<object>` |  | Coverage of eligible clips in each open project; incomplete does not identify which clip is missing |
| `analysisCoverage[].agentProjectId` | `string` | yes | Stable identifier of the project |
| `analysisCoverage[].audio` | `"complete"` \| `"incomplete"` \| `"unknown"` | yes | Project-level audio embedding coverage |
| `analysisCoverage[].visual` | `"complete"` \| `"incomplete"` \| `"unknown"` | yes | Project-level visual embedding coverage |
| `errors` | `array<object>` |  | Per-agent errors (only present when errors occurred) |
| `errors[].agent` | `string` |  | Agent identifier that reported the error |
| `errors[].message` | `string` |  | Localized error message from the agent |
| `results` | `array<object>` |  | Search results, including successful agents when other agents report errors |
| `results[].agent` | `string` |  | Agent identifier that produced this result |
| `results[].agentProjectId` | `string` |  | Stable project identifier; matches agentProjectId in [`getOpenProjects`](#getopenprojects) and is accepted by all other tools that take agentProjectId |
| `results[].duration` | `object` |  | Result duration, rounded to ms (present when meaningful) |
| `results[].duration.seconds` | `number` | yes |  |
| `results[].itemId` | `string` |  | Project item ID; matches the 'itemId' field returned by [`getProjectItems`](#getprojectitems) and accepted by [`getClipMetadata`](#getclipmetadata), [`getTranscript`](#gettranscript), moveProjectItems, etc. |
| `results[].name` | `string` |  | Display name for sorting/display |
| `results[].payload` | `object` |  |  |
| `results[].payload.clipName` | `string` |  | Master clip display name |
| `results[].payload.comments` | `string` |  | Marker comment text (marker agent) |
| `results[].payload.highlightEnd` | `integer` |  | Char offset of match end in previewText |
| `results[].payload.highlightStart` | `integer` |  | Char offset of match start in previewText |
| `results[].payload.markerColor` | `string` |  | Marker color as '#RRGGBBAA' hex string (marker agent) |
| `results[].payload.markerGUID` | `string` |  | Marker identifier (marker agent) |
| `results[].payload.markerName` | `string` |  | Marker title (marker agent) |
| `results[].payload.previewText` | `string` |  | Text context surrounding the match (transcript agent) |
| `results[].payload.property` | `string` |  | Metadata property name (metadata agent) |
| `results[].payload.regionOfInterest` | `string` |  | Spatial region annotation (visual agent) |
| `results[].payload.schema` | `string` |  | Metadata schema URI (metadata agent) |
| `results[].payload.tags` | `array<string>` |  | Additional tags |
| `results[].payload.text` | `string` |  | Text content (metadata / transcript agent) |
| `results[].payload.timePointOfInterest` | `object` |  | Time point annotation (visual agent) |
| `results[].payload.timePointOfInterest.seconds` | `number` | yes |  |
| `results[].payload.trackGroup` | `string` |  | Track group: 'audio', 'video', or 'data' |
| `results[].payload.trackIndex` | `integer` |  | Track index |
| `results[].payload.transcriptType` | `string` |  | Transcript origin: 'unknown' \| 'aggregated' \| 'transcribed' |
| `results[].projectItem` | `object` |  |  |
| `results[].projectItem.itemId` | `string` | yes | Stable project item id; pass to [`getClipMetadata`](#getclipmetadata), moveProjectItems, etc. |
| `results[].projectItem.name` | `string` | yes | Item display name |
| `results[].projectItem.type` | `"clip"` \| `"bin"` \| `"sequence"` | yes | Item kind |
| `results[].score` | `number` |  | Relevance score [0.0, 1.0]; comparable only within the same agent |
| `results[].startTime` | `object` |  | Result start time, rounded to ms (present when meaningful) |
| `results[].startTime.seconds` | `number` | yes |  |
| `results[].type` | `string` |  | Result type (e.g. 'ProjectItem') |
| `totalCount` | `integer` | yes | Total number of results returned |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "universalSearch",
  "title": "Universal Search",
  "description": "Search your whole project for specific footage, clips, or moments - by visual content, sound, spoken words, markers, or metadata. The query type is always the top-level key (TEXT, FIELD, FILTER, JOIN, or MERGE), never a 'type' property. TEXT broadcasts to all agents; use FILTER to target one: HSL.UniversalSearchAgentAdobeOneVisual, HSL.UniversalSearchAgentAudio, HSL.UniversalSearchAgentTranscript, HSL.UniversalSearchAgentMarker, HSL.UniversalSearchAgentMetadata. Visual and audio agents match by meaning via embeddings, not keywords; describe the scene or sound in plain English. Example: {\"FILTER\":{\"agents\":[\"HSL.UniversalSearchAgentAdobeOneVisual\"],\"query\":{\"TEXT\":{\"text\":\"person walking a dog on a beach at sunset\"}}}} If analysisCoverage is 'incomplete', tell the user unanalyzed clips were not searched.",
  "inputSchema": {
    "properties": {
      "query": {
        "description": "Search query object. Exactly one top-level key must be present: TEXT, FIELD, FILTER, JOIN, or MERGE. Exactly one of: [TEXT] or [FIELD] or [FILTER] or [JOIN] or [MERGE].",
        "properties": {
          "FIELD": {
            "description": "Structured property search. Only agents that support field queries respond (primarily metadata and marker agents).",
            "properties": {
              "fieldSpecs": {
                "description": "One or more field match conditions",
                "items": {
                  "properties": {
                    "content": {
                      "description": "Value to match",
                      "type": "string"
                    },
                    "operator": {
                      "description": "How content is matched against the field value",
                      "enum": [
                        "CONTAINS",
                        "EQUALS",
                        "STARTS_WITH",
                        "ENDS_WITH"
                      ],
                      "type": "string"
                    },
                    "property": {
                      "description": "Property name - e.g. Column.Intrinsic.Name, Column.UserAdded.Description",
                      "type": "string"
                    },
                    "schema": {
                      "description": "Metadata schema URI - e.g. http://ns.adobe.com/premierePrivateProjectMetaData/1.0/",
                      "type": "string"
                    }
                  },
                  "required": [
                    "schema",
                    "property",
                    "content",
                    "operator"
                  ],
                  "type": "object"
                },
                "type": "array"
              },
              "operator": {
                "description": "How to combine multiple fieldSpecs: AND = all must match, OR = any must match",
                "enum": [
                  "AND",
                  "OR"
                ],
                "type": "string"
              }
            },
            "required": [
              "fieldSpecs",
              "operator"
            ],
            "type": "object"
          },
          "FILTER": {
            "description": "Routes a subquery to a subset of agents. Exactly one of 'agents' or 'disallowAgents' must be present.",
            "properties": {
              "agents": {
                "description": "Allowlist: only these agents run the subquery. Mutually exclusive with disallowAgents.",
                "items": {
                  "description": "Agent identifier",
                  "type": "string"
                },
                "type": "array"
              },
              "disallowAgents": {
                "description": "Blocklist: all agents except these run the subquery. Mutually exclusive with agents.",
                "items": {
                  "description": "Agent identifier",
                  "type": "string"
                },
                "type": "array"
              },
              "query": {
                "description": "A nested query node - same structure as the top-level query (TEXT / FIELD / FILTER / JOIN / MERGE).",
                "type": "object"
              }
            },
            "required": [
              "query"
            ],
            "type": "object"
          },
          "JOIN": {
            "description": "Returns left results that have a matching right result. Use 'join' paths to match on raw payload fields; omit 'join' for universal entity identity matching.",
            "properties": {
              "join": {
                "description": "Join paths. ALL paths must produce equal values in at least one right result for a left result to be included. Usable raw payload keys: projectGUID, projectItemNodeID, markerGUID. Omit (or use [[\"*\"]]) to match on universal entity identity.",
                "items": {
                  "description": "Ordered payload key segments for nested traversal - e.g. [\"projectItemNodeID\"] or [\"nested\",\"key\"]",
                  "items": {
                    "description": "Payload key segment",
                    "type": "string"
                  },
                  "type": "array"
                },
                "type": "array"
              },
              "left": {
                "description": "A nested query node - same structure as the top-level query (TEXT / FIELD / FILTER / JOIN / MERGE).",
                "type": "object"
              },
              "right": {
                "description": "A nested query node - same structure as the top-level query (TEXT / FIELD / FILTER / JOIN / MERGE).",
                "type": "object"
              }
            },
            "required": [
              "left",
              "right"
            ],
            "type": "object"
          },
          "MERGE": {
            "description": "Union of results from multiple subqueries. No deduplication or filtering is applied.",
            "properties": {
              "queries": {
                "description": "Subqueries whose results are combined without deduplication. Result order is non-deterministic.",
                "items": {
                  "description": "A nested query node - same structure as the top-level query (TEXT / FIELD / FILTER / JOIN / MERGE).",
                  "type": "object"
                },
                "type": "array"
              }
            },
            "required": [
              "queries"
            ],
            "type": "object"
          },
          "TEXT": {
            "description": "Free-text search broadcast to all agents (metadata, transcript, visual, audio, marker).",
            "properties": {
              "text": {
                "description": "Search phrase broadcast to all agents that support free-text search",
                "type": "string"
              }
            },
            "required": [
              "text"
            ],
            "type": "object"
          }
        },
        "type": "object"
      }
    },
    "required": [
      "query"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "analysisCoverage": {
        "description": "Coverage of eligible clips in each open project; incomplete does not identify which clip is missing",
        "items": {
          "properties": {
            "agentProjectId": {
              "description": "Stable identifier of the project",
              "type": "string"
            },
            "audio": {
              "description": "Project-level audio embedding coverage",
              "enum": [
                "complete",
                "incomplete",
                "unknown"
              ],
              "type": "string"
            },
            "visual": {
              "description": "Project-level visual embedding coverage",
              "enum": [
                "complete",
                "incomplete",
                "unknown"
              ],
              "type": "string"
            }
          },
          "required": [
            "agentProjectId",
            "visual",
            "audio"
          ],
          "type": "object"
        },
        "type": "array"
      },
      "errors": {
        "description": "Per-agent errors (only present when errors occurred)",
        "items": {
          "properties": {
            "agent": {
              "description": "Agent identifier that reported the error",
              "type": "string"
            },
            "message": {
              "description": "Localized error message from the agent",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "results": {
        "description": "Search results, including successful agents when other agents report errors",
        "items": {
          "properties": {
            "agent": {
              "description": "Agent identifier that produced this result",
              "type": "string"
            },
            "agentProjectId": {
              "description": "Stable project identifier; matches agentProjectId in getOpenProjects and is accepted by all other tools that take agentProjectId",
              "type": "string"
            },
            "duration": {
              "description": "Result duration, rounded to ms (present when meaningful)",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "itemId": {
              "description": "Project item ID; matches the 'itemId' field returned by getProjectItems and accepted by getClipMetadata, getTranscript, moveProjectItems, etc.",
              "type": "string"
            },
            "name": {
              "description": "Display name for sorting/display",
              "type": "string"
            },
            "payload": {
              "properties": {
                "clipName": {
                  "description": "Master clip display name",
                  "type": "string"
                },
                "comments": {
                  "description": "Marker comment text (marker agent)",
                  "type": "string"
                },
                "highlightEnd": {
                  "description": "Char offset of match end in previewText",
                  "type": "integer"
                },
                "highlightStart": {
                  "description": "Char offset of match start in previewText",
                  "type": "integer"
                },
                "markerColor": {
                  "description": "Marker color as '#RRGGBBAA' hex string (marker agent)",
                  "type": "string"
                },
                "markerGUID": {
                  "description": "Marker identifier (marker agent)",
                  "type": "string"
                },
                "markerName": {
                  "description": "Marker title (marker agent)",
                  "type": "string"
                },
                "previewText": {
                  "description": "Text context surrounding the match (transcript agent)",
                  "type": "string"
                },
                "property": {
                  "description": "Metadata property name (metadata agent)",
                  "type": "string"
                },
                "regionOfInterest": {
                  "description": "Spatial region annotation (visual agent)",
                  "type": "string"
                },
                "schema": {
                  "description": "Metadata schema URI (metadata agent)",
                  "type": "string"
                },
                "tags": {
                  "description": "Additional tags",
                  "items": {
                    "description": "Tag",
                    "type": "string"
                  },
                  "type": "array"
                },
                "text": {
                  "description": "Text content (metadata / transcript agent)",
                  "type": "string"
                },
                "timePointOfInterest": {
                  "description": "Time point annotation (visual agent)",
                  "properties": {
                    "seconds": {
                      "type": "number"
                    }
                  },
                  "required": [
                    "seconds"
                  ],
                  "type": "object"
                },
                "trackGroup": {
                  "description": "Track group: 'audio', 'video', or 'data'",
                  "type": "string"
                },
                "trackIndex": {
                  "description": "Track index",
                  "type": "integer"
                },
                "transcriptType": {
                  "description": "Transcript origin: 'unknown' | 'aggregated' | 'transcribed'",
                  "type": "string"
                }
              },
              "type": "object"
            },
            "projectItem": {
              "properties": {
                "itemId": {
                  "description": "Stable project item id; pass to getClipMetadata, moveProjectItems, etc.",
                  "type": "string"
                },
                "name": {
                  "description": "Item display name",
                  "type": "string"
                },
                "type": {
                  "description": "Item kind",
                  "enum": [
                    "clip",
                    "bin",
                    "sequence"
                  ],
                  "type": "string"
                }
              },
              "required": [
                "itemId",
                "name",
                "type"
              ],
              "type": "object"
            },
            "score": {
              "description": "Relevance score [0.0, 1.0]; comparable only within the same agent",
              "type": "number"
            },
            "startTime": {
              "description": "Result start time, rounded to ms (present when meaningful)",
              "properties": {
                "seconds": {
                  "type": "number"
                }
              },
              "required": [
                "seconds"
              ],
              "type": "object"
            },
            "type": {
              "description": "Result type (e.g. 'ProjectItem')",
              "type": "string"
            }
          },
          "type": "object"
        },
        "type": "array"
      },
      "totalCount": {
        "description": "Total number of results returned",
        "type": "integer"
      }
    },
    "required": [
      "totalCount"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "idempotentHint": true,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "audio",
      "content",
      "footage",
      "text",
      "visual",
      "search",
      "universal",
      "clip",
      "premiere"
    ]
  }
}
```

</details>

[↑ Back to contents](#contents)

### writeTextDataToFile

**Write Text Data to File**

> **In plain English:** Creates a new text file, such as a subtitle or notes file, in the Assistant subfolder of the Capture-and-Generate scratch folder and returns its full path. It never overwrites an existing file, and the text can be up to 128 KB. It is flagged as potentially destructive, but in practice it only creates new files.
>
> **Key inputs:** fileName (a plain file name with its extension, no folder path), txtContent (the text to write)

**Official description:** Writes UTF-8 text to a new file in the Capture-and-Generate scratch folder's Assistant subfolder and returns its absolute path. fileName must be a valid basename without directory components. Any extension is allowed, and an existing file is never overwritten.

**Annotations:** `readOnlyHint: false`, `destructiveHint: true`, `idempotentHint: false`, `openWorldHint: false`

**Keywords:** `create`, `text`, `files`, `premiere`

**_meta:** `{"requiresSensitiveApproval": true}`

**Parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `fileName` | `string` | yes | Safe file basename with any desired extension (e.g. .txt or .srt). Directory components are not allowed, and an existing file is not overwritten. |
| `txtContent` | `string` | yes | UTF-8 text written byte-for-byte. May be empty. Maximum size is 128 KB. |

*Output note:* Outputs carry a unique per-call Base64 id under "_meta.trackingId". 

<details><summary>Output fields</summary>

| Field | Type | Required | Description |
|---|---|---|---|
| `filePath` | `string` | yes | Absolute path of the newly written file. |

</details>

<details><summary>Raw JSON definition</summary>

```json
{
  "name": "writeTextDataToFile",
  "title": "Write Text Data to File",
  "description": "Writes UTF-8 text to a new file in the Capture-and-Generate scratch folder's Assistant subfolder and returns its absolute path. fileName must be a valid basename without directory components. Any extension is allowed, and an existing file is never overwritten.",
  "inputSchema": {
    "properties": {
      "fileName": {
        "description": "Safe file basename with any desired extension (e.g. .txt or .srt). Directory components are not allowed, and an existing file is not overwritten.",
        "type": "string"
      },
      "txtContent": {
        "description": "UTF-8 text written byte-for-byte. May be empty. Maximum size is 128 KB.",
        "type": "string"
      }
    },
    "required": [
      "fileName",
      "txtContent"
    ],
    "type": "object"
  },
  "outputSchema": {
    "description": "Outputs carry a unique per-call Base64 id under \"_meta.trackingId\". ",
    "properties": {
      "filePath": {
        "description": "Absolute path of the newly written file.",
        "type": "string"
      }
    },
    "required": [
      "filePath"
    ],
    "type": "object"
  },
  "annotations": {
    "readOnlyHint": false,
    "destructiveHint": true,
    "idempotentHint": false,
    "openWorldHint": false
  },
  "_meta": {
    "keywords": [
      "create",
      "text",
      "files",
      "premiere"
    ],
    "requiresSensitiveApproval": true
  }
}
```

</details>

[↑ Back to contents](#contents)
