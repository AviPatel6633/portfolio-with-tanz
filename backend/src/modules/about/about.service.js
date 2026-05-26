const About = require("./about.model");

const getAll = async () => {
  return await About.find();
};

const getById = async (id) => {
  return await About.findById(id);
};

const create = async (data) => {
  return await About.create(data);
};

const update = async (id, data) => {
  return await About.findByIdAndUpdate(id, data, { new: true });
};

const remove = async (id) => {
  return await About.findByIdAndDelete(id);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
