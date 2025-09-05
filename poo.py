class SmartiPhone:
    def __init__(self, marca, modelo, memoria, cor):
        self.marca = marca
        self.modelo = modelo
        self.memoria = memoria
        self.cor = cor
        self.__bateria = 100  

    def ligar(self):
        print(f"{self.marca} {self.modelo} ligado.")

    def desligar(self):
        print(f"{self.marca} {self.modelo} desligado.")

    def tirar_foto(self):
        print(f"Tirando foto com {self.marca} {self.modelo}.")

    
    def mostrar_bateria(self):
        print(f"Bateria: {self.__bateria}%")


class SmartiPhonePro(SmartiPhone):
    def __init__(self, marca, modelo, memoria, cor, camera_extra):
        super().__init__(marca, modelo, memoria, cor) 
        self.camera_extra = camera_extra

    
    def gravar_video_4k(self):
        print(f"Gravando vídeo em 4K no {self.marca} {self.modelo} com {self.camera_extra} câmeras extras!")
    
