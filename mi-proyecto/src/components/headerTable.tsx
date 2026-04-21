export default function HeaderTable() {
  return (
    <thead>
        <tr>
            <th className="col-label" data-i18n="calificacion">Calificacion</th>
            <th><span className="badge malo"   data-i18n="malo">Malo</span></th>
            <th><span className="badge regular" data-i18n="regular">Regular</span></th>
            <th><span className="badge bueno"  data-i18n="bueno">Bueno</span></th>
            <th><span className="badge excelente" data-i18n="excelente">Excelente</span></th>
        </tr>
    </thead>
  );
}