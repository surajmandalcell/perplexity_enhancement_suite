import { subscribeWithSelector } from "zustand/middleware";
import { createWithEqualityFn } from "zustand/traditional";
import { mutative } from "zustand-mutative";

export type QueryBoxesDomObserverStoreType = {
  wrapper: {
    main: HTMLElement | null;
    space: HTMLElement | null;
    followUp: HTMLElement | null;
  };

  setWrapperNodes: (wrapper: {
    main?: HTMLElement | null;
    space?: HTMLElement | null;
    followUp?: HTMLElement | null;
  }) => void;

  textbox: {
    main: HTMLElement | null;
    space: HTMLElement | null;
    followUp: HTMLElement | null;
  };

  setTextboxNodes: (textbox: {
    main?: HTMLElement | null;
    space?: HTMLElement | null;
    followUp?: HTMLElement | null;
  }) => void;

  resetStore: () => void;
};

export const queryBoxesDomObserverStore =
  createWithEqualityFn<QueryBoxesDomObserverStoreType>()(
    subscribeWithSelector(
      mutative(
        (set, get): QueryBoxesDomObserverStoreType => ({
          wrapper: {
            main: null,
            space: null,
            followUp: null,
          },
          textbox: {
            main: null,
            space: null,
            followUp: null,
          },

          setWrapperNodes: (wrapper) => {
            set({
              wrapper: {
                ...get().wrapper,
                ...wrapper,
              },
            });
          },

          setTextboxNodes: (textbox) => {
            set({
              textbox: {
                ...get().textbox,
                ...textbox,
              },
            });
          },

          resetStore: () => {
            set({
              wrapper: {
                main: null,
                space: null,
                followUp: null,
              },
              textbox: {
                main: null,
                space: null,
                followUp: null,
              },
            });
          },
        }),
      ),
    ),
  );

export const useQueryBoxesDomObserverStore = queryBoxesDomObserverStore;
