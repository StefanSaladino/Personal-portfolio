export const RECOVERY_PATHS = [
  {
    "id": "lost",
    "label": "Lost connection",
    "description": "An existing set edit is saved locally before the network request. The connection returns and the original mutation is replayed.",
    "kind": "SAVE_SET",
    "stages": [
      {
        "title": "Persist the intention",
        "detail": "The existing set changes from 8 to 9 reps. The queue item and recovery state are saved before a network attempt.",
        "device": 9,
        "server": 8,
        "revision": 4,
        "queue": "Pending",
        "receipt": false,
        "attempt": 0
      },
      {
        "title": "Connection drops",
        "detail": "The app retains the local workout and pending mutation. Structural and lifecycle actions wait for a safe server boundary.",
        "device": 9,
        "server": 8,
        "revision": 4,
        "queue": "Pending",
        "receipt": false,
        "attempt": 0
      },
      {
        "title": "Reconnect and replay",
        "detail": "The same key and expected revision reach the server. The server accepts the edit, advances the revision and records the receipt atomically.",
        "device": 9,
        "server": 9,
        "revision": 5,
        "queue": "Pending",
        "receipt": true,
        "attempt": 1
      },
      {
        "title": "Reconcile the workout",
        "detail": "After acknowledgment, the queue item is removed and the authoritative workout data is read again.",
        "device": 9,
        "server": 9,
        "revision": 5,
        "queue": "Drained",
        "receipt": true,
        "attempt": 1
      }
    ]
  },
  {
    "id": "ambiguous",
    "label": "Lost acknowledgment",
    "description": "An online add-set request commits, but the response never reaches the device. Retrying must not create another set.",
    "kind": "ADD_SET",
    "stages": [
      {
        "title": "Persist the add request",
        "detail": "The device has two existing sets. Before adding another, it durably records one mutation key and its payload.",
        "device": 2,
        "server": 2,
        "revision": null,
        "queue": "Pending",
        "receipt": false,
        "attempt": 0
      },
      {
        "title": "Commit without acknowledgment",
        "detail": "The server creates the third set and its receipt in one transaction. The device loses the response, so the queue entry remains pending.",
        "device": 2,
        "server": 3,
        "revision": null,
        "queue": "Pending",
        "receipt": true,
        "attempt": 1
      },
      {
        "title": "Replay the same identity",
        "detail": "On retry the request carries the original key and identical payload. The stored result is returned instead of creating a fourth set.",
        "device": 2,
        "server": 3,
        "revision": null,
        "queue": "Pending",
        "receipt": true,
        "attempt": 2
      },
      {
        "title": "Recover the authoritative state",
        "detail": "Acknowledgment drains the queue. The client reads the three authoritative sets, including the one created before the connection failed.",
        "device": 3,
        "server": 3,
        "revision": null,
        "queue": "Drained",
        "receipt": true,
        "attempt": 2
      }
    ]
  },
  {
    "id": "conflict",
    "label": "Conflicting edit",
    "description": "A local set edit and a newer edit on another device share the same starting revision. The older request must not overwrite the newer one.",
    "kind": "SAVE_SET",
    "stages": [
      {
        "title": "Keep the observed revision",
        "detail": "The device queues 9 reps using expected revision 4. The original server value is 8 reps.",
        "device": 9,
        "server": 8,
        "revision": 4,
        "queue": "Pending",
        "receipt": false,
        "attempt": 0
      },
      {
        "title": "Another device saves first",
        "detail": "A different device saves 10 reps and the server revision advances to 5. The pending edit still expects revision 4.",
        "device": 9,
        "server": 10,
        "revision": 5,
        "queue": "Pending",
        "receipt": false,
        "attempt": 0
      },
      {
        "title": "Stop at the conflict",
        "detail": "The gateway detects the stale revision and returns WORKOUT_CONFLICT. The queue stops; later mutations cannot overtake it.",
        "device": 9,
        "server": 10,
        "revision": 5,
        "queue": "Conflict",
        "receipt": false,
        "attempt": 1
      },
      {
        "title": "Use server version",
        "detail": "The user explicitly chooses the authoritative version. Pending local changes for this workout are discarded and stale drafts cleared.",
        "device": 10,
        "server": 10,
        "revision": 5,
        "queue": "Discarded by choice",
        "receipt": false,
        "attempt": 1
      }
    ]
  },
  {
    "id": "retry",
    "label": "Repeated failure",
    "description": "Retryable failures have a limited automatic retry budget. A manual retry resets the attempt cycle without replacing the mutation identity.",
    "kind": "SAVE_SET",
    "stages": [
      {
        "title": "Persist the request",
        "detail": "The local draft and mutation key are retained. Automatic replay is eligible once the durable queue is ready.",
        "device": 9,
        "server": 8,
        "revision": 4,
        "queue": "Pending",
        "receipt": false,
        "attempt": 0
      },
      {
        "title": "First retryable failure",
        "detail": "The failed attempt is recorded. The next automatic retry is scheduled after one second.",
        "device": 9,
        "server": 8,
        "revision": 4,
        "queue": "Pending",
        "receipt": false,
        "attempt": 1
      },
      {
        "title": "Second retryable failure",
        "detail": "The persisted attempt metadata now schedules a two-second retry delay.",
        "device": 9,
        "server": 8,
        "revision": 4,
        "queue": "Pending",
        "receipt": false,
        "attempt": 2
      },
      {
        "title": "Third retryable failure",
        "detail": "The next retry delay is four seconds. A later queue item cannot pass this pending head.",
        "device": 9,
        "server": 8,
        "revision": 4,
        "queue": "Pending",
        "receipt": false,
        "attempt": 3
      },
      {
        "title": "Automatic replay stops",
        "detail": "The fourth retryable failure exhausts the automatic budget. The item remains durably blocked rather than retrying forever.",
        "device": 9,
        "server": 8,
        "revision": 4,
        "queue": "Blocked",
        "receipt": false,
        "attempt": 4
      },
      {
        "title": "Retry sync",
        "detail": "The user resets retry metadata, keeping the original key. In this example connectivity recovers, the server acknowledges the edit and authoritative data is reloaded.",
        "device": 9,
        "server": 9,
        "revision": 5,
        "queue": "Drained",
        "receipt": true,
        "attempt": 0
      }
    ]
  }
];
export function advance(path,index){return Math.min(path.stages.length-1,Math.max(0,index+1));}
export function previous(index){return Math.max(0,index-1);}
