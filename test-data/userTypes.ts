import { User } from '../models/User';

const PASSWORD = 'secret_sauce';

export const userTypes = {
  standard: new User('standard_user', PASSWORD),
  lockedOut: new User('locked_out_user', PASSWORD),
  problem: new User('problem_user', PASSWORD),
  performanceGlitch: new User('performance_glitch_user', PASSWORD),
  error: new User('error_user', PASSWORD),
  visual: new User('visual_user', PASSWORD),
  invalid: new User('invalid_user', 'wrong_password'),
  missingUsername: new User('', PASSWORD),
  missingPassword: new User('standard_user', ''),
};

export type UserTypes = typeof userTypes;
