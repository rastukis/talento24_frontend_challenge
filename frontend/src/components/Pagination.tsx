interface Props {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function Pagination({page, totalPages, previous, next, onPageChange,}: Props) {
    return (
        <div
            style={{
                marginTop: 20,
                display: "flex",
                gap: 10,
            }}
        >
            <button
                disabled={page <= 1}
                onClick={() =>
                    onPageChange(previous)
                }
                className="btn btn-small"
            >
                Anterior
            </button>

            <span>
        Página {page} de {totalPages}
      </span>

            <button
                disabled={page >= totalPages}
                onClick={() =>
                    onPageChange(next)
                }
                className="btn btn-small"
            >
                Siguiente
            </button>
        </div>
    );
}