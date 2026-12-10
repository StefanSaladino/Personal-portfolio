export const EXAMPLES = {
  "weighted": {
    "name": "Barbell bench press",
    "metric": "Estimated one-rep max",
    "unit": "kg",
    "baseline": {
      "kg": 100,
      "reps": 5,
      "mode": "weighted"
    },
    "cases": [
      {
        "label": "More repetitions at lighter weight",
        "kg": 95,
        "reps": 8,
        "mode": "weighted"
      },
      {
        "label": "A lower observation",
        "kg": 100,
        "reps": 4,
        "mode": "weighted"
      },
      {
        "label": "Same as the best",
        "kg": 100,
        "reps": 5,
        "mode": "weighted"
      },
      {
        "label": "Outside the comparison range",
        "kg": 100,
        "reps": 13,
        "mode": "weighted"
      }
    ]
  },
  "bodyweight": {
    "name": "Pull-up",
    "metric": "Plain bodyweight repetitions",
    "unit": "reps",
    "baseline": {
      "kg": 0,
      "reps": 10,
      "mode": "plain"
    },
    "cases": [
      {
        "label": "More plain repetitions",
        "kg": 0,
        "reps": 12,
        "mode": "plain"
      },
      {
        "label": "Fewer plain repetitions",
        "kg": 0,
        "reps": 8,
        "mode": "plain"
      },
      {
        "label": "Added weight",
        "kg": 15,
        "reps": 8,
        "mode": "added"
      },
      {
        "label": "Assisted repetitions",
        "kg": 20,
        "reps": 14,
        "mode": "assisted"
      }
    ]
  }
};
export function epley(kg,reps){return Number.isFinite(kg)&&Number.isFinite(reps)&&kg>0&&reps>=1&&reps<=12?kg*(1+reps/30):null;}
export function comparable(mode,observation){if(mode==="weighted")return observation.mode==="weighted"?epley(observation.kg,observation.reps):null;return observation.mode==="plain"&&Number.isInteger(observation.reps)&&observation.reps>0?observation.reps:null;}
export function compare(mode,index){const example=EXAMPLES[mode],candidate=example.cases[index]??example.cases[0],prior=comparable(mode,example.baseline),latest=comparable(mode,candidate),newBest=latest!==null&&latest>prior;return {prior,latest,best:newBest?latest:prior,newBest,change:latest===null?null:(latest-prior)/prior,status:latest===null?"not-comparable":newBest?"new-best":latest===prior?"matched":"retained",volume:mode==="weighted"?candidate.kg*candidate.reps:null};}
