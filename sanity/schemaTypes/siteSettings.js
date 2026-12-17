export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    { name: 'announcement', title: 'Announcement Banner', type: 'string' },
    { name: 'azadPhone', title: 'Azad Sahib Phone', type: 'string', initialValue: '03464110855' },
    { name: 'muzammalPhone', title: 'Muzammal Ali Phone', type: 'string', initialValue: '03126156370' },
    { name: 'classStartText', title: 'Class Start Text', type: 'string', initialValue: '2nd & 3rd January 2027 (Saturday & Sunday)' },
  ],
};
