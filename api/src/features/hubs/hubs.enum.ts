import {
  hubUserRoleEnum,
  hubUserStatusEnum,
} from '../../database/schema/hubs.js';

export type HUB_USER_ROLE = (typeof hubUserRoleEnum.enumValues)[number];
export type HUB_USER_STATUS = (typeof hubUserStatusEnum.enumValues)[number];
