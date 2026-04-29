/* eslint-disable no-unused-vars */
const Service = require('./Service');

/**
* Lista todas as tarefas
*
* returns List
* */
const tarefasGET = () => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Remove uma tarefa
*
* id String 
* no response value expected for this operation
* */
const tarefasIdDELETE = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        id,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Busca uma tarefa por ID
*
* id Integer 
* returns Tarefa
* */
const tarefasIdGET = ({ id }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        id,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Atualiza uma tarefa existente
*
* id Integer 
* atualizaTarefa AtualizaTarefa 
* returns Tarefa
* */
const tarefasIdPUT = ({ id, atualizaTarefa }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        id,
        atualizaTarefa,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Cria uma nova tarefa
*
* novaTarefa NovaTarefa 
* returns Tarefa
* */
const tarefasPOST = ({ novaTarefa }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        novaTarefa,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

module.exports = {
  tarefasGET,
  tarefasIdDELETE,
  tarefasIdGET,
  tarefasIdPUT,
  tarefasPOST,
};
