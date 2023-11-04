const getData = () => {
  return [
    {
      id: 1,
      title: 'Test',
      body: 'Lorem Ipsum',
      archived: false,
      createAt: '2022-04-14T04:27:34.572Z',
    },
    {
      id: 2,
      title: 'Test archived',
      body: 'Lorem Ipsum',
      archived: true,
      createAt: '2022-04-14T04:27:34.572Z',
    },
  ];
 }
  
 export { getData };