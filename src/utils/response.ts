export const sendSuccessResponse = (res, data) => {
  res.status(200).json({ success: true, data });
};

export const sendErrorResponse = (res, error) => {
  res.status(500).json({ success: false, message: error.message || 'An error occurred' });
};
