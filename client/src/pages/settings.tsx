import { useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Moon, Sun, Bell, Globe, Key, Info, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export default function Settings() {
  const [, setLocation] = useLocation();
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [apiKey, setApiKey] = useState("");

  return (
    <div className="min-h-screen gradient-bg">
      <header className="sticky top-0 z-50 bg-capy-dark/90 backdrop-blur-md border-b border-white/10 px-4 py-4">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation("/")}
            className="w-10 h-10 rounded-full bg-white/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-white">Configurações</h1>
            <p className="text-sm text-gray-400">Personalize sua experiência</p>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 pb-24 space-y-6">
        {/* Appearance Section */}
        <section className="card-gradient rounded-2xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <div className="w-8 h-8 bg-capy-purple/20 rounded-lg flex items-center justify-center mr-3">
              {darkMode ? <Moon className="w-4 h-4 text-capy-purple" /> : <Sun className="w-4 h-4 text-capy-purple" />}
            </div>
            Aparência
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Modo Escuro</p>
                <p className="text-gray-400 text-sm">Ative para uma experiência visual mais confortável</p>
              </div>
              <Switch
                checked={darkMode}
                onCheckedChange={setDarkMode}
              />
            </div>
          </div>
        </section>

        {/* Notifications Section */}
        <section className="card-gradient rounded-2xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <div className="w-8 h-8 bg-capy-blue/20 rounded-lg flex items-center justify-center mr-3">
              <Bell className="w-4 h-4 text-capy-blue" />
            </div>
            Notificações
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Notificações Push</p>
                <p className="text-gray-400 text-sm">Receba atualizações sobre novas ferramentas</p>
              </div>
              <Switch
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </div>
          </div>
        </section>

        {/* API Configuration */}
        <section className="card-gradient rounded-2xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <div className="w-8 h-8 bg-capy-orange/20 rounded-lg flex items-center justify-center mr-3">
              <Key className="w-4 h-4 text-capy-orange" />
            </div>
            Configuração da API Google AI Studio
          </h3>
          
          <div className="space-y-4">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Info className="w-5 h-5 text-blue-400 mt-0.5" />
                <div>
                  <h4 className="text-blue-400 font-medium mb-1">Como obter sua API Key</h4>
                  <p className="text-gray-300 text-sm mb-2">
                    Para usar as ferramentas IA, você precisa de uma chave do Google AI Studio:
                  </p>
                  <ol className="text-gray-300 text-sm space-y-1 list-decimal list-inside">
                    <li>Acesse <span className="text-blue-400">aistudio.google.com</span></li>
                    <li>Faça login com sua conta Google</li>
                    <li>Clique em "Get API Key"</li>
                    <li>Copie a chave e cole aqui</li>
                  </ol>
                </div>
              </div>
            </div>
            
            <div>
              <label className="text-white font-medium mb-2 block">Chave da API do Google AI Studio</label>
              <input
                type="password"
                placeholder="AIzaSy... (Cole sua API Key aqui)"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-capy-purple focus:outline-none"
              />
              <p className="text-gray-400 text-xs mt-2">
                Sua chave é salva localmente e não é compartilhada
              </p>
            </div>
            
            <Button
              onClick={() => window.open("https://aistudio.google.com", "_blank")}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Obter API Key no Google AI Studio
            </Button>
          </div>
        </section>

        {/* Language Section */}
        <section className="card-gradient rounded-2xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center mr-3">
              <Globe className="w-4 h-4 text-green-400" />
            </div>
            Idioma
          </h3>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Português (Brasil)</p>
              <p className="text-gray-400 text-sm">Idioma da interface</p>
            </div>
            <Badge variant="secondary" className="bg-green-500/20 text-green-400">
              Ativo
            </Badge>
          </div>
        </section>

        <Separator className="bg-white/10" />

        {/* About Section */}
        <section className="card-gradient rounded-2xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <div className="w-8 h-8 bg-gray-500/20 rounded-lg flex items-center justify-center mr-3">
              <Info className="w-4 h-4 text-gray-400" />
            </div>
            Sobre o App
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Versão</span>
              <span className="text-white">1.0.0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Build</span>
              <span className="text-white">PWA-2024</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Última atualização</span>
              <span className="text-white">Hoje</span>
            </div>
          </div>
        </section>

        {/* Links Section */}
        <section className="space-y-3">
          <Button
            variant="outline"
            className="w-full justify-between bg-white/5 border-white/20 text-white hover:bg-white/10"
            onClick={() => window.open("https://github.com/faelscarpato/capyuniverse", "_blank")}
          >
            <span>Código Fonte</span>
            <ExternalLink className="w-4 h-4" />
          </Button>
          
          <Button
            variant="outline"
            className="w-full justify-between bg-white/5 border-white/20 text-white hover:bg-white/10"
            onClick={() => window.open("https://faelscarpato.github.io/capyuniverse/", "_blank")}
          >
            <span>Site Original</span>
            <ExternalLink className="w-4 h-4" />
          </Button>
        </section>

        {/* Footer */}
        <div className="text-center py-6">
          <p className="text-gray-400 text-sm">
            Feito com ❤️ pela comunidade CapyUniverse
          </p>
          <div className="flex items-center justify-center mt-2">
            <span className="text-2xl mr-2">🐹</span>
            <span className="text-capy-purple font-medium">CapyUniverse IA</span>
          </div>
        </div>
      </main>
    </div>
  );
}
