import { BodyLog } from './BodyLog';
import { DailyLog } from './DailyLog';
import { DecisionLog } from './DecisionLog';
import { Exercise } from './Exercise';
import { Food } from './Food';
import { FoodLog } from './FoodLog';
import { MealTemplate } from './MealTemplate';
import { MealTemplateItem } from './MealTemplateItem';
import { Profile } from './Profile';
import { ProgressPhoto } from './ProgressPhoto';
import { Review } from './Review';
import { WorkoutSession } from './WorkoutSession';
import { WorkoutSet } from './WorkoutSet';
import { WorkoutTemplate } from './WorkoutTemplate';
import { WorkoutTemplateExercise } from './WorkoutTemplateExercise';

export const MODEL_CLASSES = [
  Profile,
  Food,
  MealTemplate,
  MealTemplateItem,
  FoodLog,
  Exercise,
  WorkoutSession,
  WorkoutSet,
  WorkoutTemplate,
  WorkoutTemplateExercise,
  BodyLog,
  DailyLog,
  ProgressPhoto,
  Review,
  DecisionLog,
];

export {
  Profile,
  Food,
  MealTemplate,
  MealTemplateItem,
  FoodLog,
  Exercise,
  WorkoutSession,
  WorkoutSet,
  WorkoutTemplate,
  WorkoutTemplateExercise,
  BodyLog,
  DailyLog,
  ProgressPhoto,
  Review,
  DecisionLog,
};
export { TABLE_NAMES, type AppTableName, type TableNameKey } from './tableNames';
export { schema, CURRENT_SCHEMA_VERSION } from './schema';
