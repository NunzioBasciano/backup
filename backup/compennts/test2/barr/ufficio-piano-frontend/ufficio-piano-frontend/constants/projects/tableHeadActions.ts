export const tableHeadActions = [
  { label: 'titolo azione', width: 'w-[350px]' },
  { label: 'lentini', width: 'w-[250px]' },
  { label: 'carlentini', width: 'w-[250px]' },
  { label: 'francofonte', width: 'w-[250px]' },
];

export const generateTableActions = (municipality: string) => {
  return [
    { label: 'titolo azione', width: 'w-[350px]' },
    { label: municipality, width: 'w-[250px]' },
    { label: '', width: 'w-[250px]' },
    { label: '', width: 'w-[250px]' },
  ];
};
