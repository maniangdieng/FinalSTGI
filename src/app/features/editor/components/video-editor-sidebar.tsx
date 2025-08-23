import { Button, Slider, TextInput } from "@mantine/core";

export const VideoEditorSidebar = ({
  editor,
  activeTool,
  onChangeActiveTool,
  videoRef,
  startTime,
  setStartTime,
  endTime,
  setEndTime,
  handleSaveVideo,
  handleUploadVideo,
}) => {
  return (
    <div className="bg-white p-4 h-full w-[240px] shadow-lg">
      <h3 className="text-lg font-bold mb-2">Éditeur Vidéo</h3>
      <input
        type="file"
        accept="video/*"
        onChange={handleUploadVideo}
        className="mb-4"
      />
      <TextInput
        label="Début (s)"
        type="number"
        value={startTime}
        onChange={(e) => setStartTime(parseFloat(e.target.value))}
        min={0}
        max={endTime || 60}
        className="mb-2"
      />
      <TextInput
        label="Fin (s)"
        type="number"
        value={endTime}
        onChange={(e) => setEndTime(parseFloat(e.target.value))}
        min={startTime || 0}
        max={videoRef.current?.duration || 60}
        className="mb-4"
      />
      <Slider
        label="Plage de découpage"
        min={0}
        max={videoRef.current?.duration || 60}
        value={[startTime, endTime]}
        onChange={([start, end]) => {
          setStartTime(start);
          setEndTime(end);
        }}
        className="mb-4"
      />
      <Button
        onClick={() => onChangeActiveTool("select")}
        className="bg-gray-500 text-white mr-2"
      >
        Retour
      </Button>
      <Button onClick={handleSaveVideo} className="bg-blue-500 text-white">
        Sauvegarder
      </Button>
    </div>
  );
};
