/**
 * The TarefasController file is a very simple one, which does not need to be changed manually,
 * unless there's a case where business logic routes the request to an entity which is not
 * the service.
 * The heavy lifting of the Controller item is done in Request.js - that is where request
 * parameters are extracted and sent to the service, and where response is handled.
 */

const Controller = require('./Controller');
const service = require('../services/TarefasService');
const tarefasGET = async (request, response) => {
  await Controller.handleRequest(request, response, service.tarefasGET);
};

const tarefasIdDELETE = async (request, response) => {
  await Controller.handleRequest(request, response, service.tarefasIdDELETE);
};

const tarefasIdGET = async (request, response) => {
  await Controller.handleRequest(request, response, service.tarefasIdGET);
};

const tarefasIdPUT = async (request, response) => {
  await Controller.handleRequest(request, response, service.tarefasIdPUT);
};

const tarefasPOST = async (request, response) => {
  await Controller.handleRequest(request, response, service.tarefasPOST);
};


module.exports = {
  tarefasGET,
  tarefasIdDELETE,
  tarefasIdGET,
  tarefasIdPUT,
  tarefasPOST,
};
