export const SCENARIOS = [
  {
    "id": "equal",
    "label": "Different strength, same rules",
    "title": "The weight is different. The award is not.",
    "detail": "Both athletes complete a qualifying lift, train four distinct eligible exercises, improve one established weighted personal best by 5% and run for 20 minutes.",
    "people": [
      {
        "name": "Athlete A",
        "note": "Prior e1RM 60 kg · New e1RM 63 kg",
        "lifts": 1,
        "exercises": [
          "bench",
          "row",
          "squat",
          "press"
        ],
        "improvements": [
          {
            "id": "bench",
            "prior": 60,
            "current": 63
          }
        ],
        "runs": [
          20
        ]
      },
      {
        "name": "Athlete B",
        "note": "Prior e1RM 120 kg · New e1RM 126 kg",
        "lifts": 1,
        "exercises": [
          "bench",
          "row",
          "squat",
          "press"
        ],
        "improvements": [
          {
            "id": "bench",
            "prior": 120,
            "current": 126
          }
        ],
        "runs": [
          20
        ]
      }
    ]
  },
  {
    "id": "baseline",
    "label": "First observation",
    "title": "A baseline is not a progression bonus.",
    "detail": "Both athletes complete the same four eligible exercises. Only the second athlete has an established comparable personal best.",
    "people": [
      {
        "name": "First observation",
        "note": "No prior comparable observation",
        "lifts": 1,
        "exercises": [
          "bench",
          "row",
          "squat",
          "press"
        ],
        "improvements": [
          {
            "id": "bench",
            "prior": null,
            "current": 63
          }
        ],
        "runs": []
      },
      {
        "name": "Established baseline",
        "note": "Prior e1RM 60 kg · New e1RM 63 kg",
        "lifts": 1,
        "exercises": [
          "bench",
          "row",
          "squat",
          "press"
        ],
        "improvements": [
          {
            "id": "bench",
            "prior": 60,
            "current": 63
          }
        ],
        "runs": []
      }
    ]
  },
  {
    "id": "cap",
    "label": "Daily safeguards",
    "title": "More entries do not mean unlimited XP.",
    "detail": "The second day includes another qualifying lift, more than six exercises, extra improvements and another eligible run. The daily awards remain bounded.",
    "people": [
      {
        "name": "At the ceiling",
        "note": "One qualifying lift · Six eligible exercises · Two 5% improvements · One 45-minute run",
        "lifts": 1,
        "exercises": [
          "bench",
          "row",
          "squat",
          "press",
          "curl",
          "pulldown"
        ],
        "improvements": [
          {
            "id": "bench",
            "prior": 100,
            "current": 105
          },
          {
            "id": "row",
            "prior": 100,
            "current": 105
          }
        ],
        "runs": [
          45
        ]
      },
      {
        "name": "More recorded activity",
        "note": "Two qualifying lifts · Eight eligible exercises · Three 5% improvements · Two eligible runs",
        "lifts": 2,
        "exercises": [
          "bench",
          "row",
          "squat",
          "press",
          "curl",
          "pulldown",
          "deadlift",
          "raise",
          "bench"
        ],
        "improvements": [
          {
            "id": "bench",
            "prior": 100,
            "current": 105
          },
          {
            "id": "row",
            "prior": 100,
            "current": 105
          },
          {
            "id": "squat",
            "prior": 100,
            "current": 105
          }
        ],
        "runs": [
          45,
          60
        ]
      }
    ]
  },
  {
    "id": "cardio",
    "label": "Cardio and lifting",
    "title": "Cardio complements the lifting goal.",
    "detail": "A qualifying run may contribute the daily accessory bonus, but it does not count as a lifting day or replace the lifting-workout award.",
    "people": [
      {
        "name": "Run only",
        "note": "45-minute eligible run",
        "lifts": 0,
        "exercises": [],
        "improvements": [],
        "runs": [
          45
        ]
      },
      {
        "name": "Lift and run",
        "note": "One qualifying lift · Four eligible exercises · 45-minute run",
        "lifts": 1,
        "exercises": [
          "bench",
          "row",
          "squat",
          "press"
        ],
        "improvements": [],
        "runs": [
          45
        ]
      }
    ]
  }
];
export function weightedBonus(prior,current){if(prior===null||!Number.isFinite(prior)||prior<=0||!Number.isFinite(current)||current<=prior)return 0;const r=(current-prior)/prior+1e-12;return r<.01?0:r<.025?5:r<.05?10:15;}
export function exampleScore(p){const lifting=p.lifts>0?50:0;const exercise=Math.min(6,new Set(p.exercises).size)*5;const perExercise=new Map();if(lifting)for(const x of p.improvements)perExercise.set(x.id,Math.max(perExercise.get(x.id)??0,weightedBonus(x.prior,x.current)));const progression=Math.min(30,[...perExercise.values()].reduce((s,x)=>s+x,0));const cardio=Math.max(0,...p.runs.filter(m=>Number.isFinite(m)&&m>=15&&m<=360).map(m=>m>=45?15:m>=30?10:5));return {lifting,exercise,progression,cardio,total:Math.min(125,lifting+exercise+progression+cardio),liftingDay:lifting>0};}
