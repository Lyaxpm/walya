export const response = (res, status, message, data = null) => {
  res.json({ status, message, data });
};
