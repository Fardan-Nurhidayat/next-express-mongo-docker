const getAllNotes = (req, res) => {
  res.json({
    success: true,
    message: "Get All Notes",
    data: [
      {
        id: 1,
        title: "Notes - 1",
        description: "Notes -1 For Testing",
      },
    ],
  });
};

export { getAllNotes };
