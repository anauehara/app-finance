import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { TrendingUp, ChevronRight, PlusCircle, Trash2 } from 'lucide-react'
import { getInvestments, logInvestmentValue, deleteInvestment } from '@/services/api.js'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Badge } from '@/components/ui/badge.jsx'

export default function Home() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [value, setValue] = useState('')

  const { data: investments = [], isLoading } = useQuery({
    queryKey: ['investments'],
    queryFn: getInvestments,
  })

  const logMutation = useMutation({
    mutationFn: logInvestmentValue,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['investments'] })
      setValue('')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteInvestment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['investments'] })
    },
  })

  function handleSubmit(e) {
    e.preventDefault()
    logMutation.mutate({ name, type, value })
  }

  function handleDelete(e, id, investmentName) {
    e.stopPropagation()
    if (confirm(`Deseja deletar "${investmentName}" e todo o seu histórico?`)) {
      deleteMutation.mutate(id)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-10">

        <div className="flex items-center gap-2 mb-8">
          <TrendingUp className="text-primary w-6 h-6" />
          <h1 className="text-2xl font-bold text-foreground">Meus Investimentos</h1>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-primary" />
              Registrar valor
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="type">Tipo</Label>
                <Input
                  id="type"
                  placeholder="ex: Renda Fixa, Ações, FII"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="name">Nome</Label>
                <Input
                  id="name"
                  placeholder="ex: Tesouro Direto, PETR4"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="value">Valor atual (R$)</Label>
                <Input
                  id="value"
                  type="number"
                  step="0.01"
                  placeholder="ex: 1523.45"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" disabled={logMutation.isPending} className="w-full mt-2">
                {logMutation.isPending ? 'Salvando...' : 'Registrar'}
              </Button>
              {logMutation.isError && (
                <p className="text-sm text-destructive">Erro ao registrar valor.</p>
              )}
              {logMutation.isSuccess && (
                <p className="text-sm text-primary">Valor registrado com sucesso!</p>
              )}
            </form>
          </CardContent>
        </Card>

        <h2 className="text-lg font-semibold mb-4">Investimentos</h2>

        {isLoading && <p className="text-muted-foreground text-sm">Carregando...</p>}

        {!isLoading && investments.length === 0 && (
          <p className="text-muted-foreground text-sm">Nenhum investimento registrado ainda.</p>
        )}

        <div className="flex flex-col gap-3">
          {investments.map((inv) => (
            <Card
              key={inv.id}
              className="hover:border-primary/50 hover:shadow-md transition-all"
            >
              <CardContent className="flex items-center justify-between py-4 px-6">
                <button
                  onClick={() => navigate(`/investments/${inv.id}`)}
                  className="flex items-center gap-3 flex-1 text-left"
                >
                  <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">{inv.name}</span>
                  <Badge>{inv.type}</Badge>
                </button>
                <div className="flex items-center gap-2">
                  <ChevronRight
                    className="w-4 h-4 text-muted-foreground cursor-pointer"
                    onClick={() => navigate(`/investments/${inv.id}`)}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => handleDelete(e, inv.id, inv.name)}
                    disabled={deleteMutation.isPending}
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 p-1 h-auto"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </div>
  )
}
