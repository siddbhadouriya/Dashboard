export const getContracts = () => fetch('/contracts.json').then(res => res.json());

export const getContractById = (id) =>
  fetch('/contracts.json')
    .then(res => res.json())
    .then(data => data.find(contract => contract.id === id));
