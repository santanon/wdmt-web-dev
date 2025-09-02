import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FileForm } from "interfaces/setting_type/reduxType";
import { RootState } from "store/store";

const initialState: FileForm = { form: new FormData(), fileTypes: [] };

const filesSlice = createSlice({
  name: "files",
  initialState,
  
  reducers: {
    addNewFile(state, action: PayloadAction<[File, number]>) {
      const newForm = new FormData();
      if (state.form.has("files")) {
        const files = state.form.getAll("files") as File[];
        let noDuplicateFile = false;
        for (const i in files) {
          if (files[i].name == action.payload[0].name) {
            noDuplicateFile = true;
          } else {
            newForm.append("files", files[i]);
          }
        }
        if (noDuplicateFile) {
          newForm.append("files", action.payload[0]);
          state.fileTypes.push();
        }
        state.form = newForm;
      } else {
        state.form.append("files", action.payload[0]);
        state.fileTypes.push(action.payload[1]);
      }
    },
    removeFile(state, action: PayloadAction<string>) {
      const newForm = new FormData();
      const files = state.form.getAll("files") as File[];
      for (const i in files) {
        if (files[i].name !== action.payload) {
          newForm.append("files", files[i]);
          state.fileTypes = state.fileTypes.splice(Number(i), 1);
        }
      }
      state.form = newForm;
    },
    addOneFile(state, action: PayloadAction<File>) {
      const newForm = new FormData();
      newForm.append("files", action.payload);
      state.form = newForm;
    },
    setDefaultFile(state) {
      const newForm = new FormData();
      state.form = newForm;
      state.fileTypes = [];
    },
  },
});

export const { addNewFile, removeFile, addOneFile, setDefaultFile } =
  filesSlice.actions;

export const filesState = (state: RootState) => state.files;

export default filesSlice.reducer;
