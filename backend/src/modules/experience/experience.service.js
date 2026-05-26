const Experience = require("./experience.model");

const getAll = async () => {
  return await Experience.find();
};

const getById = async (id) => {
  return await Experience.findById(id);
};

const create = async (data) => {
  return await Experience.create(data);
};

const update = async (id, data) => {
  return await Experience.findByIdAndUpdate(id, data, { new: true });
};

const remove = async (id) => {
  return await Experience.findByIdAndDelete(id);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
