export interface InstitutionInfo {
  name: string;
  location: string;
  tutor: string;
  director: string;
  gradeTeacher: string;
  grade: string;
  whatsapp: {
    /** Human readable Venezuelan number, e.g. 0414-471-9804. */
    display: string;
    /** International format for wa.me, without punctuation. */
    e164: string;
  };
}

export const INSTITUTION: InstitutionInfo = {
  name: 'Unidad Educativa Hijos de Luz',
  location: 'Bucaral, Flor Amarillo, Valencia, Edo. Carabobo',
  tutor: 'Elvis Polanco',
  director: 'Iris de Mujica',
  gradeTeacher: 'Jose Guevara',
  grade: '5to Año',
  whatsapp: {
    display: '0414-471-9804',
    e164: '584144719804',
  },
};

export const WHATSAPP_URL = `https://wa.me/${INSTITUTION.whatsapp.e164}`;
