import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LayoutDashboard, Users, MessageSquare, MapPin } from 'lucide-react';

export default function AdminDashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      {/* TODO: Add Sidebar for admin */}
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <h1 className="text-2xl font-semibold">Panel de Administración</h1>
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
           <Card>
              <CardHeader>
                <CardTitle>Bienvenido, Administrador</CardTitle>
                <CardDescription>
                  Desde aquí puedes gestionar todo el contenido de la plataforma, como aprobar nuevas publicaciones, moderar reseñas y administrar usuarios.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>Próximamente se añadirán más funcionalidades de administración.</p>
                 <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Gestionar Lugares</CardTitle>
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+150</div>
                        <p className="text-xs text-muted-foreground">Lugares en la plataforma</p>
                    </CardContent>
                    </Card>
                    <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Moderar Reseñas</CardTitle>
                        <MessageSquare className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+875</div>
                        <p className="text-xs text-muted-foreground">Reseñas por revisar</p>
                    </CardContent>
                    </Card>
                    <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Gestionar Usuarios</CardTitle>
                        <Users className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+340</div>
                        <p className="text-xs text-muted-foreground">Usuarios registrados</p>
                    </CardContent>
                    </Card>
                </div>
              </CardContent>
            </Card>
        </main>
      </div>
    </div>
  );
}
