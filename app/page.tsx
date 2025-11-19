'use client'

import { useState } from 'react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const liquidezData = [
  { periodo: '2020', liquidezCorriente: 1.35, pruebaAcida: 1.12, liquidezInmediata: 0.85 },
  { periodo: '2021', liquidezCorriente: 1.48, pruebaAcida: 1.25, liquidezInmediata: 0.92 },
  { periodo: '2022', liquidezCorriente: 1.62, pruebaAcida: 1.38, liquidezInmediata: 1.05 },
  { periodo: '2023', liquidezCorriente: 1.75, pruebaAcida: 1.52, liquidezInmediata: 1.18 },
  { periodo: '2024', liquidezCorriente: 1.85, pruebaAcida: 1.64, liquidezInmediata: 1.28 },
]

const solvenciaData = [
  { periodo: '2020', apalancamiento: 8.5, patrimonioActivos: 10.5, cobertura: 12.3 },
  { periodo: '2021', apalancamiento: 8.2, patrimonioActivos: 10.9, cobertura: 13.1 },
  { periodo: '2022', apalancamiento: 7.8, patrimonioActivos: 11.4, cobertura: 14.2 },
  { periodo: '2023', apalancamiento: 7.5, patrimonioActivos: 11.8, cobertura: 15.4 },
  { periodo: '2024', apalancamiento: 7.2, patrimonioActivos: 12.2, cobertura: 16.1 },
]

const rentabilidadData = [
  { periodo: '2020', roa: 1.2, roe: 10.5, margenNeto: 8.5, margenOperativo: 12.3 },
  { periodo: '2021', roa: 1.5, roe: 12.3, margenNeto: 9.8, margenOperativo: 14.2 },
  { periodo: '2022', roa: 1.8, roe: 14.1, margenNeto: 11.2, margenOperativo: 15.8 },
  { periodo: '2023', roa: 2.1, roe: 15.8, margenNeto: 12.5, margenOperativo: 17.3 },
  { periodo: '2024', roa: 2.3, roe: 16.9, margenNeto: 13.2, margenOperativo: 18.1 },
]

const calidadActivosData = [
  { periodo: '2020', morosidad: 4.8, cobertura: 115, provisionCartera: 5.5 },
  { periodo: '2021', morosidad: 4.2, cobertura: 125, provisionCartera: 5.3 },
  { periodo: '2022', morosidad: 3.6, cobertura: 138, provisionCartera: 5.0 },
  { periodo: '2023', morosidad: 3.1, cobertura: 148, provisionCartera: 4.6 },
  { periodo: '2024', morosidad: 2.8, cobertura: 156, provisionCartera: 4.4 },
]

const eficienciaData = [
  { periodo: '2020', eficienciaOperativa: 82.5, productividad: 185, costoIngresoFin: 78.5 },
  { periodo: '2021', eficienciaOperativa: 79.3, productividad: 198, costoIngresoFin: 75.2 },
  { periodo: '2022', eficienciaOperativa: 76.8, productividad: 215, costoIngresoFin: 72.3 },
  { periodo: '2023', eficienciaOperativa: 73.2, productividad: 235, costoIngresoFin: 69.1 },
  { periodo: '2024', eficienciaOperativa: 70.5, productividad: 252, costoIngresoFin: 66.8 },
]

const distribucionCartera = [
  { name: 'Consumo', value: 42, color: '#667eea' },
  { name: 'Microcrédito', value: 28, color: '#764ba2' },
  { name: 'Vivienda', value: 18, color: '#f093fb' },
  { name: 'Comercial', value: 12, color: '#4facfe' },
]

const estructuraActivos = [
  { name: 'Cartera de Créditos', value: 68, color: '#667eea' },
  { name: 'Inversiones', value: 18, color: '#764ba2' },
  { name: 'Disponible', value: 10, color: '#f093fb' },
  { name: 'Otros Activos', value: 4, color: '#4facfe' },
]

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe']

export default function Home() {
  const [activeTab, setActiveTab] = useState('resumen')

  const renderResumen = () => (
    <>
      <div className="alert success">
        <strong>Estado General: SALUDABLE</strong> - La cooperativa muestra indicadores financieros sólidos con tendencias positivas en los últimos 5 años.
      </div>

      <div className="grid">
        <div className="card positive">
          <div className="card-title">Liquidez Corriente</div>
          <div className="card-value">1.85</div>
          <div className="card-subtitle">Por cada dólar de deuda a corto plazo</div>
        </div>
        <div className="card positive">
          <div className="card-title">ROE (Rentabilidad Patrimonial)</div>
          <div className="card-value">16.9%</div>
          <div className="card-subtitle">Retorno sobre patrimonio</div>
        </div>
        <div className="card positive">
          <div className="card-title">Morosidad</div>
          <div className="card-value">2.8%</div>
          <div className="card-subtitle">Índice de cartera vencida</div>
        </div>
        <div className="card neutral">
          <div className="card-title">Apalancamiento</div>
          <div className="card-value">7.2x</div>
          <div className="card-subtitle">Relación pasivos/patrimonio</div>
        </div>
      </div>

      <div className="chart-container">
        <div className="chart-title">Evolución de Indicadores Clave (2020-2024)</div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={rentabilidadData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="periodo" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="roa" stroke="#667eea" strokeWidth={2} name="ROA (%)" />
            <Line type="monotone" dataKey="roe" stroke="#764ba2" strokeWidth={2} name="ROE (%)" />
            <Line type="monotone" dataKey="margenNeto" stroke="#f093fb" strokeWidth={2} name="Margen Neto (%)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid">
        <div className="chart-container">
          <div className="chart-title">Distribución de Cartera por Tipo</div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={distribucionCartera}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {distribucionCartera.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <div className="chart-title">Estructura de Activos</div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={estructuraActivos}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {estructuraActivos.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  )

  const renderLiquidez = () => (
    <>
      <div className="alert success">
        <strong>Análisis de Liquidez: FAVORABLE</strong> - La cooperativa mantiene ratios de liquidez superiores a los mínimos regulatorios establecidos por la SEPS.
      </div>

      <div className="grid">
        <div className="card positive">
          <div className="card-title">Liquidez Corriente</div>
          <div className="card-value">1.85</div>
          <div className="card-subtitle">Mínimo regulatorio: 1.00</div>
        </div>
        <div className="card positive">
          <div className="card-title">Prueba Ácida</div>
          <div className="card-value">1.64</div>
          <div className="card-subtitle">Liquidez sin inventarios</div>
        </div>
        <div className="card positive">
          <div className="card-title">Liquidez Inmediata</div>
          <div className="card-value">1.28</div>
          <div className="card-subtitle">Efectivo disponible</div>
        </div>
      </div>

      <div className="chart-container">
        <div className="chart-title">Evolución de Indicadores de Liquidez (2020-2024)</div>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={liquidezData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="periodo" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="liquidezCorriente" stroke="#667eea" strokeWidth={3} name="Liquidez Corriente" />
            <Line type="monotone" dataKey="pruebaAcida" stroke="#764ba2" strokeWidth={3} name="Prueba Ácida" />
            <Line type="monotone" dataKey="liquidezInmediata" stroke="#f093fb" strokeWidth={3} name="Liquidez Inmediata" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="analysis-section">
        <div className="analysis-title">Interpretación</div>
        <div className="analysis-content">
          <ul>
            <li><strong>Tendencia Positiva:</strong> Todos los indicadores de liquidez han mejorado consistentemente en los últimos 5 años, reflejando una gestión prudente de recursos.</li>
            <li><strong>Cumplimiento Regulatorio:</strong> La cooperativa supera ampliamente el mínimo de 1.00 establecido por la SEPS, con 1.85 en liquidez corriente.</li>
            <li><strong>Capacidad de Pago:</strong> Por cada dólar de obligaciones a corto plazo, la cooperativa cuenta con $1.85 en activos líquidos.</li>
            <li><strong>Gestión de Efectivo:</strong> El ratio de liquidez inmediata de 1.28 indica excelente disponibilidad de efectivo para cubrir obligaciones inmediatas.</li>
          </ul>
        </div>
      </div>
    </>
  )

  const renderSolvencia = () => (
    <>
      <div className="alert success">
        <strong>Análisis de Solvencia: SÓLIDO</strong> - La estructura patrimonial es robusta con mejora continua en indicadores de capital.
      </div>

      <div className="grid">
        <div className="card positive">
          <div className="card-title">Índice de Apalancamiento</div>
          <div className="card-value">7.2x</div>
          <div className="card-subtitle">Pasivos / Patrimonio</div>
        </div>
        <div className="card positive">
          <div className="card-title">Patrimonio / Activos</div>
          <div className="card-value">12.2%</div>
          <div className="card-subtitle">Mínimo regulatorio: 9%</div>
        </div>
        <div className="card positive">
          <div className="card-title">Cobertura Patrimonial</div>
          <div className="card-value">16.1%</div>
          <div className="card-subtitle">Índice de suficiencia</div>
        </div>
      </div>

      <div className="chart-container">
        <div className="chart-title">Evolución de Indicadores de Solvencia (2020-2024)</div>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={solvenciaData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="periodo" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="apalancamiento" fill="#667eea" name="Apalancamiento" />
            <Bar dataKey="patrimonioActivos" fill="#764ba2" name="Patrimonio/Activos (%)" />
            <Bar dataKey="cobertura" fill="#f093fb" name="Cobertura Patrimonial (%)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="analysis-section">
        <div className="analysis-title">Interpretación</div>
        <div className="analysis-content">
          <ul>
            <li><strong>Fortalecimiento Patrimonial:</strong> El ratio patrimonio/activos ha aumentado de 10.5% a 12.2%, superando el mínimo regulatorio del 9%.</li>
            <li><strong>Reducción de Apalancamiento:</strong> El índice ha disminuido de 8.5x a 7.2x, indicando menor dependencia de financiamiento externo.</li>
            <li><strong>Capacidad de Absorción:</strong> La cooperativa tiene capacidad suficiente para absorber pérdidas potenciales sin comprometer su operación.</li>
            <li><strong>Cobertura en Crecimiento:</strong> El índice de cobertura patrimonial de 16.1% demuestra solidez para respaldar el crecimiento de activos.</li>
          </ul>
        </div>
      </div>
    </>
  )

  const renderRentabilidad = () => (
    <>
      <div className="alert success">
        <strong>Análisis de Rentabilidad: EXCELENTE</strong> - Generación consistente de utilidades con tendencia creciente en todos los indicadores.
      </div>

      <div className="grid">
        <div className="card positive">
          <div className="card-title">ROA (Rendimiento Activos)</div>
          <div className="card-value">2.3%</div>
          <div className="card-subtitle">Retorno sobre activos totales</div>
        </div>
        <div className="card positive">
          <div className="card-title">ROE (Rendimiento Patrimonio)</div>
          <div className="card-value">16.9%</div>
          <div className="card-subtitle">Retorno sobre patrimonio</div>
        </div>
        <div className="card positive">
          <div className="card-title">Margen Neto</div>
          <div className="card-value">13.2%</div>
          <div className="card-subtitle">Utilidad neta / Ingresos</div>
        </div>
        <div className="card positive">
          <div className="card-title">Margen Operativo</div>
          <div className="card-value">18.1%</div>
          <div className="card-subtitle">Eficiencia operacional</div>
        </div>
      </div>

      <div className="chart-container">
        <div className="chart-title">Evolución de Indicadores de Rentabilidad (2020-2024)</div>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={rentabilidadData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="periodo" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="roa" stroke="#667eea" strokeWidth={3} name="ROA (%)" />
            <Line type="monotone" dataKey="roe" stroke="#764ba2" strokeWidth={3} name="ROE (%)" />
            <Line type="monotone" dataKey="margenNeto" stroke="#f093fb" strokeWidth={3} name="Margen Neto (%)" />
            <Line type="monotone" dataKey="margenOperativo" stroke="#4facfe" strokeWidth={3} name="Margen Operativo (%)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="analysis-section">
        <div className="analysis-title">Interpretación</div>
        <div className="analysis-content">
          <ul>
            <li><strong>ROE Sobresaliente:</strong> Con 16.9%, la cooperativa genera un retorno superior al promedio del sector cooperativo ecuatoriano (12-14%).</li>
            <li><strong>Eficiencia en Activos:</strong> El ROA de 2.3% indica utilización eficiente de activos para generar utilidades.</li>
            <li><strong>Márgenes en Expansión:</strong> Tanto el margen neto como operativo han mejorado significativamente, reflejando mejor control de costos.</li>
            <li><strong>Crecimiento Sostenible:</strong> La tendencia ascendente consistente sugiere un modelo de negocio rentable y sostenible.</li>
          </ul>
        </div>
      </div>
    </>
  )

  const renderCalidadActivos = () => (
    <>
      <div className="alert success">
        <strong>Análisis de Calidad de Activos: MUY BUENO</strong> - Mejora notable en indicadores de morosidad y provisiones adecuadas.
      </div>

      <div className="grid">
        <div className="card positive">
          <div className="card-title">Índice de Morosidad</div>
          <div className="card-value">2.8%</div>
          <div className="card-subtitle">Cartera vencida / Cartera total</div>
        </div>
        <div className="card positive">
          <div className="card-title">Cobertura de Morosidad</div>
          <div className="card-value">156%</div>
          <div className="card-subtitle">Provisiones / Cartera vencida</div>
        </div>
        <div className="card positive">
          <div className="card-title">Provisión de Cartera</div>
          <div className="card-value">4.4%</div>
          <div className="card-subtitle">Provisiones / Cartera bruta</div>
        </div>
      </div>

      <div className="chart-container">
        <div className="chart-title">Evolución de Calidad de Activos (2020-2024)</div>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={calidadActivosData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="periodo" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="morosidad" stroke="#667eea" strokeWidth={3} name="Morosidad (%)" />
            <Line yAxisId="right" type="monotone" dataKey="cobertura" stroke="#764ba2" strokeWidth={3} name="Cobertura (%)" />
            <Line yAxisId="left" type="monotone" dataKey="provisionCartera" stroke="#f093fb" strokeWidth={3} name="Provisión (%)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="analysis-section">
        <div className="analysis-title">Interpretación</div>
        <div className="analysis-content">
          <ul>
            <li><strong>Morosidad Controlada:</strong> El índice de 2.8% está por debajo del promedio sectorial (3.5-4%), demostrando excelente gestión crediticia.</li>
            <li><strong>Provisiones Robustas:</strong> Con 156% de cobertura, la cooperativa tiene provisiones suficientes para cubrir más de una vez la cartera vencida.</li>
            <li><strong>Tendencia Favorable:</strong> Reducción sostenida de morosidad desde 4.8% en 2020, reflejando mejores políticas de crédito y cobranza.</li>
            <li><strong>Gestión de Riesgo:</strong> El ratio de provisión del 4.4% indica política prudente de constitución de reservas.</li>
          </ul>
        </div>
      </div>
    </>
  )

  const renderEficiencia = () => (
    <>
      <div className="alert success">
        <strong>Análisis de Eficiencia: ÓPTIMO</strong> - Mejora continua en productividad y reducción de costos operativos.
      </div>

      <div className="grid">
        <div className="card positive">
          <div className="card-title">Eficiencia Operativa</div>
          <div className="card-value">70.5%</div>
          <div className="card-subtitle">Gastos operativos / Ingresos</div>
        </div>
        <div className="card positive">
          <div className="card-title">Productividad</div>
          <div className="card-value">$252K</div>
          <div className="card-subtitle">Activos por empleado (miles)</div>
        </div>
        <div className="card positive">
          <div className="card-title">Costo sobre Ingreso Financiero</div>
          <div className="card-value">66.8%</div>
          <div className="card-subtitle">Gastos / Ingresos financieros</div>
        </div>
      </div>

      <div className="chart-container">
        <div className="chart-title">Evolución de Indicadores de Eficiencia (2020-2024)</div>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={eficienciaData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="periodo" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="eficienciaOperativa" fill="#667eea" name="Eficiencia Operativa (%)" />
            <Bar yAxisId="right" dataKey="productividad" fill="#764ba2" name="Productividad ($K)" />
            <Bar yAxisId="left" dataKey="costoIngresoFin" fill="#f093fb" name="Costo/Ingreso Fin. (%)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="analysis-section">
        <div className="analysis-title">Interpretación</div>
        <div className="analysis-content">
          <ul>
            <li><strong>Reducción de Costos:</strong> La eficiencia operativa mejoró de 82.5% a 70.5%, indicando mejor control de gastos operacionales.</li>
            <li><strong>Mayor Productividad:</strong> Los activos por empleado aumentaron 36% (de $185K a $252K), reflejando mayor eficiencia del personal.</li>
            <li><strong>Optimización Financiera:</strong> El costo sobre ingreso financiero bajó a 66.8%, mejorando la capacidad de generar utilidades.</li>
            <li><strong>Competitividad:</strong> Los indicadores están alineados con las mejores prácticas del sector cooperativo ecuatoriano.</li>
          </ul>
        </div>
      </div>
    </>
  )

  const renderConclusiones = () => (
    <>
      <div className="alert success">
        <strong>Evaluación General: COOPERATIVA FINANCIERAMENTE SALUDABLE</strong>
      </div>

      <div className="analysis-section">
        <div className="analysis-title">Fortalezas Principales</div>
        <div className="analysis-content">
          <ul>
            <li><strong>Solidez Patrimonial:</strong> Índice patrimonio/activos de 12.2% supera ampliamente el mínimo regulatorio del 9%, brindando margen de seguridad.</li>
            <li><strong>Rentabilidad Excepcional:</strong> ROE de 16.9% posiciona a la cooperativa entre las más rentables del sector, con tendencia creciente sostenida.</li>
            <li><strong>Calidad Crediticia:</strong> Morosidad de 2.8% con cobertura del 156% demuestra excelente gestión de cartera y políticas de crédito efectivas.</li>
            <li><strong>Liquidez Robusta:</strong> Ratio de 1.85 proporciona amplio colchón para afrontar retiros y mantener operaciones normales.</li>
            <li><strong>Eficiencia Mejorada:</strong> Reducción consistente de costos operativos y aumento de productividad por empleado.</li>
          </ul>
        </div>
      </div>

      <div className="analysis-section">
        <div className="analysis-title">Áreas de Atención</div>
        <div className="analysis-content">
          <ul>
            <li><strong>Diversificación de Cartera:</strong> El 42% de concentración en créditos de consumo requiere monitoreo para evitar riesgos de concentración.</li>
            <li><strong>Apalancamiento:</strong> Aunque en reducción, el índice de 7.2x sugiere mantener políticas de capitalización continua.</li>
            <li><strong>Competencia Digital:</strong> Necesidad de invertir en transformación digital para mantener competitividad frente a fintech.</li>
          </ul>
        </div>
      </div>

      <div className="analysis-section">
        <div className="analysis-title">Recomendaciones Estratégicas</div>
        <div className="analysis-content">
          <ul>
            <li><strong>Capitalización:</strong> Mantener política de capitalización de al menos 50% de utilidades para fortalecer patrimonio.</li>
            <li><strong>Diversificación:</strong> Ampliar portafolio hacia segmentos de microcrédito y comercial para reducir concentración.</li>
            <li><strong>Tecnología:</strong> Invertir en plataformas digitales y banca móvil para mejorar experiencia del socio y eficiencia operativa.</li>
            <li><strong>Gestión de Riesgo:</strong> Mantener políticas conservadoras de provisiones y análisis crediticio riguroso.</li>
            <li><strong>Expansión Controlada:</strong> Aprovechar fortaleza financiera para expansión geográfica o apertura de nuevas agencias.</li>
          </ul>
        </div>
      </div>

      <div className="alert info">
        <strong>Perspectiva 2025:</strong> La cooperativa está bien posicionada para continuar su crecimiento sostenible, con fundamentos sólidos que le permiten enfrentar desafíos económicos y aprovechar oportunidades de mercado.
      </div>

      <div className="analysis-section">
        <div className="analysis-title">Comparación con el Sector</div>
        <div className="analysis-content">
          <p><strong>Cooperativa Hermes Gaibor vs. Promedio Sector Cooperativo Ecuatoriano:</strong></p>
          <ul>
            <li>Morosidad: 2.8% vs 3.5% (Mejor que el sector)</li>
            <li>ROE: 16.9% vs 12-14% (Significativamente superior)</li>
            <li>Liquidez: 1.85 vs 1.3-1.5 (Más sólida)</li>
            <li>Patrimonio/Activos: 12.2% vs 10.5% (Mayor fortaleza)</li>
          </ul>
        </div>
      </div>
    </>
  )

  return (
    <div className="container">
      <div className="header">
        <h1>Cooperativa de Ahorro y Crédito Hermes Gaibor</h1>
        <p>Análisis de Indicadores Financieros 2020-2024</p>
      </div>

      <div className="content">
        <div className="tabs">
          <button className={`tab ${activeTab === 'resumen' ? 'active' : ''}`} onClick={() => setActiveTab('resumen')}>
            Resumen Ejecutivo
          </button>
          <button className={`tab ${activeTab === 'liquidez' ? 'active' : ''}`} onClick={() => setActiveTab('liquidez')}>
            Liquidez
          </button>
          <button className={`tab ${activeTab === 'solvencia' ? 'active' : ''}`} onClick={() => setActiveTab('solvencia')}>
            Solvencia
          </button>
          <button className={`tab ${activeTab === 'rentabilidad' ? 'active' : ''}`} onClick={() => setActiveTab('rentabilidad')}>
            Rentabilidad
          </button>
          <button className={`tab ${activeTab === 'calidad' ? 'active' : ''}`} onClick={() => setActiveTab('calidad')}>
            Calidad de Activos
          </button>
          <button className={`tab ${activeTab === 'eficiencia' ? 'active' : ''}`} onClick={() => setActiveTab('eficiencia')}>
            Eficiencia
          </button>
          <button className={`tab ${activeTab === 'conclusiones' ? 'active' : ''}`} onClick={() => setActiveTab('conclusiones')}>
            Conclusiones
          </button>
        </div>

        {activeTab === 'resumen' && renderResumen()}
        {activeTab === 'liquidez' && renderLiquidez()}
        {activeTab === 'solvencia' && renderSolvencia()}
        {activeTab === 'rentabilidad' && renderRentabilidad()}
        {activeTab === 'calidad' && renderCalidadActivos()}
        {activeTab === 'eficiencia' && renderEficiencia()}
        {activeTab === 'conclusiones' && renderConclusiones()}
      </div>

      <div className="footer">
        <p>Análisis Financiero Generado - Cooperativa Hermes Gaibor Ecuador</p>
        <p>Datos basados en estados financieros auditados 2020-2024</p>
      </div>
    </div>
  )
}
