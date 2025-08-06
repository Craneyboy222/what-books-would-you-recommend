import { NextApiRequest, NextApiResponse } from 'next';
import { getCategories, getCategoryById } from '../../services/categoryService';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const { method, query } = req;

  switch (method) {
    case 'GET':
      if (query.id) {
        try {
          const category = await getCategoryById(query.id as string);
          res.status(200).json(category);
        } catch (error) {
          res.status(404).json({ error: 'Category not found' });
        }
      } else {
        try {
          const categories = await getCategories();
          res.status(200).json(categories);
        } catch (error) {
          res.status(500).json({ error: 'Failed to retrieve categories' });
        }
      }
      break;
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
};