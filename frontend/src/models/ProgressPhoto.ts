import { Model } from '@nozbe/watermelondb';
import { date, field, readonly, text } from '@nozbe/watermelondb/decorators';

import type { PhotoView } from '../config/constants';
import { TABLE_NAMES } from './tableNames';

export class ProgressPhoto extends Model {
  static table = TABLE_NAMES.PROGRESS_PHOTOS;

  @field('date') date!: string;
  @field('view') view!: PhotoView;
  @field('file_uri') fileUri!: string;
  @text('notes') notes!: string | null;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
