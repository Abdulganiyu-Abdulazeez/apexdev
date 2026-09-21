// Sound effects disabled per user request

class SoundFXEngine {
  public toggleMute(): boolean {
    return true;
  }

  public getMuted(): boolean {
    return true;
  }

  public playClick() {}
  public playHover() {}
  public playSuccess() {}
  public playWarp() {}
}

export const soundFX = new SoundFXEngine();
