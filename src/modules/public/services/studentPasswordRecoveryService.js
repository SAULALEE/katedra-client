import {
  requestPasswordReset,
  resetPassword
} from '../../../app/services/passwordRecoveryService.js';

// The portal hint makes the emailed link open the student reset page.
export const requestStudentPasswordReset = (email) => requestPasswordReset(email, { portal: 'alumnos' });

export { resetPassword as resetStudentPassword };
