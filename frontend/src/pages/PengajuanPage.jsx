import React from 'react';
import { useNavigate } from 'react-router-dom';
import FormPengajuan from '../components/FormPengajuan';

export default function PengajuanPage() {
  const navigate = useNavigate();

  return (
    <FormPengajuan
      onSuccessSubmit={() => {
        setTimeout(() => {
          navigate('/approval');
        }, 1200);
      }}
    />
  );
}
