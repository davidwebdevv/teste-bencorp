const express = require('express');
const router = express.Router();

/**
 * Converte data de YYYY-MM-DD para:
 * - formato BR (DD/MM/YYYY)
 * - formato por extenso
 */
router.post('/converter-data', (req, res) => {
  try {
    const { data } = req.body;

    if (!data) {
      return res.status(400).json({ erro: 'Data não enviada' });
    }

    const partes = data.split('-');
    if (partes.length !== 3) {
      return res.status(400).json({ erro: 'Formato inválido' });
    }

    const [ano, mes, dia] = partes;

    const date = new Date(ano, mes - 1, dia);
    if (isNaN(date.getTime())) {
      return res.status(400).json({ erro: 'Data inválida' });
    }

    const meses = [
      'janeiro', 'fevereiro', 'março', 'abril',
      'maio', 'junho', 'julho', 'agosto',
      'setembro', 'outubro', 'novembro', 'dezembro'
    ];

    return res.json({
      br: `${dia.padStart(2, '0')}/${mes.padStart(2, '0')}/${ano}`,
      extenso: `${Number(dia)} de ${meses[mes - 1]} de ${ano}`
    });

  } catch (err) {
    return res.status(500).json({ erro: 'Erro interno' });
  }
});


/**
 * Separa clínicas por faixa de distância
 */
router.post('/clinicas', (req, res) => {
  try {
    const { clinics } = req.body;

    if (!Array.isArray(clinics)) {
      return res.status(400).json({ erro: 'Lista de clínicas inválida' });
    }

    const resultado = {
      clinicasA10Km: [],
      clinicasA30Km: [],
      clinicasA50Km: []
    };

    clinics.forEach(clinic => {
      const { id, nome, distance } = clinic;

      if (distance == null) return;

      const item = { id, nome };

      if (distance <= 10) {
        resultado.clinicasA10Km.push(item);
      } else if (distance <= 30) {
        resultado.clinicasA30Km.push(item);
      } else if (distance <= 50) {
        resultado.clinicasA50Km.push(item);
      }
    });

    return res.json(resultado);

  } catch (err) {
    return res.status(500).json({ erro: 'Erro interno' });
  }
});

module.exports = router;