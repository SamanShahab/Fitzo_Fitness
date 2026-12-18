import Photo from "../models/Photo.js";

export const uploadPhoto = async (req, res) => {
  const photo = await Photo.create({ ...req.body, user: req.user.id });
  res.json(photo);
};

export const getPhotos = async (req, res) => {
  const photos = await Photo.find({ user: req.user.id });
  res.json(photos);
};
