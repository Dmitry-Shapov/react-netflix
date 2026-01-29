import { memo, useCallback, useState } from "react";
// import { FavoriteButton } from "./FavoriteButton";
import { Modal } from "./components/ui/Modal";
function MovieCard({ image, names, year, description, tags, rating }) {
  const [isOpenModal, setIsOpenModal] = useState(false);

  const openModal = useCallback(() => {
    setIsOpenModal(true);
  }, []);

  return (
    <div className="relative rounded-2xl overflow-hidden bg-neutral-900 shadow-lg">
      {isOpenModal && (
        <Modal
          onClose={() => {
            setIsOpenModal(false);
          }}
        >
          <img
            src={image}
            alt="Movie poster"
            className="w-50 md:h-70 md:w-100 object-cover rounded-2xl"
          />
          <div className="md:pl-6 gap-2 flex flex-col">
            <div className="text-2xl">{names}</div>
            <p className="text-xl">{year}</p>
            <ul className="flex gap-4 flex-wrap">
              {tags.map((item) => (
                <li className="text-xl rounded-2xl bg-[#36454F] p-1.5">
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-x">{description}</p>
            <p className="text-xl absolute right-4 bottom-4 text-white bg-[#36454F] p-2 rounded-2xl">
              {rating}
            </p>
          </div>
        </Modal>
      )}
      <img
        src={image}
        alt="Movie poster"
        className="w-full h-auto object-cover"
      />
      <div className="absolute top-2 right-2 z-10">
        {/* <FavoriteButton /> */}
        <button
          className="btn"
          onClick={() => {
            openModal(true);
          }}
        >
          🎥
        </button>
      </div>

      <div className="botton-0 left-0 w-full bg-gradien-to-t from-black/80 to-transparent p-2 text-sm text-white font-semibold flex flex-col text-center">
        <p>{year}</p>
        <p>{names}</p>
      </div>
    </div>
  );
}

export default memo(MovieCard);
