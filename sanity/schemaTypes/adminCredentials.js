export default {
  name: 'adminCredentials',
  title: 'Admin Credentials',
  type: 'document',
  fields: [
    { name: 'email', title: 'Admin Email', type: 'string', readOnly: true },
    { name: 'passwordHash', title: 'Password Hash', type: 'string', hidden: true },
  ],
  preview: {
    select: { title: 'email' },
    prepare({ title }) {
      return { title: title || 'Admin account' };
    },
  },
};