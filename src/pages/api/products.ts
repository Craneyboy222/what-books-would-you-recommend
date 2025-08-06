import { NextApiRequest, NextApiResponse } from 'next';
import { getProducts, getProductById } from '../../services/productService';

export default async (req: NextApiRequest, res: NextApiResponse) => {
  const { method, query } = req;

  switch (method) {
    case 'GET':
      if (query.id) {
        try {
          const product = await getProductById(query.id as string);
          res.status(200).json(product);
        } catch (error) {
          res.status(404).json({ error: 'Product not found' });
        }
      } else {
        try {
          const products = await getProducts();
          res.status(200).json(products);
        } catch (error) {
          res.status(500).json({ error: 'Failed to retrieve products' });
        }
      }
      break;
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
};