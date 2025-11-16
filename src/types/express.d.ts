// הופך את הקובץ ל"מודול" כדי שמרצה לא יתנגש עם אחרים
export {};

declare global {
  namespace Express {
    interface Request {
      id?: string;
      householdId?: string;
    }
  }
}
