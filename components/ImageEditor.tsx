
import React, { useState, useRef, useCallback } from 'react';
import { geminiService } from '../services/geminiService';
import { Button } from './Button';
import { FileData } from '../types';

export const ImageEditor: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileData, setFileData] = useState<FileData | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setSourceImage(reader.result as string);
        setFileData({
          base64: base64String,
          mimeType: file.type
        });
        setEditedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!fileData || !prompt.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const result = await geminiService.editImage(prompt, fileData.base64, fileData.mimeType);
      setEditedImage(result);
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error al procesar la imagen.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSourceImage(null);
    setEditedImage(null);
    setFileData(null);
    setPrompt('');
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-8">
      <div className="glass rounded-3xl p-6 md:p-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-rose-400">
            Editor de Imágenes con IA
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Prueba nuestra tecnología de vanguardia. Sube una imagen y dile a nuestra IA qué cambios quieres realizar. ¡Es mágico!
          </p>
        </div>

        {!sourceImage ? (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-indigo-500/30 rounded-3xl p-12 text-center cursor-pointer hover:border-indigo-500/60 hover:bg-white/5 transition-all group"
          >
            <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <i className="fas fa-cloud-upload-alt text-3xl text-indigo-400"></i>
            </div>
            <h3 className="text-xl font-semibold mb-2">Selecciona una imagen</h3>
            <p className="text-slate-500">JPG, PNG o WEBP (Máx. 5MB)</p>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              className="hidden" 
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Display Area */}
            <div className="space-y-6">
              <div className="relative group rounded-2xl overflow-hidden border border-white/10 aspect-video bg-black/20">
                <img 
                  src={editedImage || sourceImage} 
                  alt="Vista previa" 
                  className="w-full h-full object-contain"
                />
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10">
                  {editedImage ? 'Editado por IA' : 'Original'}
                </div>
              </div>

              {editedImage && (
                <div className="flex gap-4">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setEditedImage(null)}
                  >
                    Ver Original
                  </Button>
                  <a 
                    href={editedImage} 
                    download="edited-image.png"
                    className="flex-1"
                  >
                    <Button variant="secondary" className="w-full" leftIcon={<i className="fas fa-download"></i>}>
                      Descargar
                    </Button>
                  </a>
                </div>
              )}
            </div>

            {/* Controls Area */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">¿Qué deseas cambiar?</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ej: Añade un filtro retro, elimina a la persona del fondo, cambia el cielo a uno nocturno..."
                  className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {['Filtro retro', 'Estilo dibujo', 'Añadir nubes', 'Más brillo'].map((suggest) => (
                  <button
                    key={suggest}
                    onClick={() => setPrompt(suggest)}
                    className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 hover:bg-indigo-500/20 transition-colors"
                  >
                    {suggest}
                  </button>
                ))}
              </div>

              {error && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm flex items-center gap-3">
                  <i className="fas fa-exclamation-circle"></i>
                  {error}
                </div>
              )}

              <div className="flex gap-4">
                <Button 
                  onClick={handleEdit} 
                  isLoading={loading} 
                  className="flex-1"
                  disabled={!prompt.trim()}
                >
                  Generar Edición
                </Button>
                <Button 
                  variant="outline" 
                  onClick={reset}
                  disabled={loading}
                >
                  Cambiar Imagen
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
