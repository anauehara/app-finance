import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { ArrowLeft, TrendingUp } from 'lucide-react'
import { getInvestmentHistory } from '@/services/api.js'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('pt-BR')
}

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { data, isLoading } = useQuery({
    queryKey: ['investment', id],
    queryFn: () => getInvestmentHistory(id),
  })

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center text-muted-foreground">
      Carregando...
    </div>
  )

  const entries = data?.entries ?? []
  const lastEntry = entries[entries.length - 1]

  const chartData = entries.map((entry) => ({
    date: formatDate(entry.date),
    value: entry.value,
  }))

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-10">

        <Button variant="ghost" onClick={() => navigate('/')} className="mb-6 -ml-2">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>

        <div className="flex items-center gap-3 mb-2">
          <TrendingUp className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-bold">{data?.investment?.name}</h1>
          <Badge>{data?.investment?.type}</Badge>
        </div>

        {lastEntry && (
          <p className="text-muted-foreground text-sm mb-8">
            Último valor:{' '}
            <span className="font-semibold text-foreground">{formatCurrency(lastEntry.value)}</span>
            {' '}em {formatDate(lastEntry.date)}
          </p>
        )}

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Evolução do valor</CardTitle>
          </CardHeader>
          <CardContent>
            {chartData.length > 1 ? (
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis
                    tickFormatter={(v) => `R$ ${v.toLocaleString('pt-BR')}`}
                    width={100}
                    tick={{ fontSize: 12 }}
                    stroke="hsl(var(--muted-foreground))"
                  />
                  <Tooltip
                    formatter={(v) => [formatCurrency(v), 'Valor']}
                    contentStyle={{
                      background: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--primary))', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-sm py-8 text-center">
                Registre ao menos 2 valores para ver o gráfico.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Histórico</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {entries.length === 0 ? (
              <p className="text-muted-foreground text-sm px-6 pb-6">Sem registros.</p>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-6 py-3 text-muted-foreground font-medium">Data</th>
                    <th className="text-right px-6 py-3 text-muted-foreground font-medium">Valor</th>
                  </tr>
                </thead>
                <tbody>
                  {[...entries].reverse().map((entry) => (
                    <tr key={entry.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-3 text-muted-foreground">{formatDate(entry.date)}</td>
                      <td className="px-6 py-3 text-right font-medium">{formatCurrency(entry.value)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </CardContent>
        </Card>

      </div>
    </div>
  )
}
