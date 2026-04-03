import { useState, useEffect } from 'react';
import { getCVData } from '../models/cvData.model';

export const useCVData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    const fetchData = async () => {
      try {
        setLoading(true);
        // Simulamos un leve retraso de red
        await new Promise(resolve => setTimeout(resolve, 500));
        const cvData = await getCVData();
        if (isMounted) {
          setData(cvData);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err);
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return { data, loading, error };
};
