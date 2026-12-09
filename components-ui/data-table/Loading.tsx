import { useContext } from 'react';
import { DataTableContainerContext, IDataTableContext } from './DataTable';
import PlaceHolder from '../place-holder';

const Loading = () => {
    const { headerGroups, getTableBodyProps } = useContext<IDataTableContext>(DataTableContainerContext);
    return (

        <tbody {...getTableBodyProps()}>
            {headerGroups.map((headerGroup: any, hIdx) => (
                <tr {...headerGroup.getHeaderGroupProps()} key={`1-${hIdx}`}>
                    {headerGroup.headers.map((column: any, idx: number) => {
                        return (
                            <td

                                {...column.getHeaderProps()}

                                style={{
                                    width: column.placeholderOf
                                        ? column.placeholderOf.width ??
                                        column.placeholderOf.minWidth
                                        : column.width ?? column.minWidth,
                                }}
                                key={`1-${hIdx}-${idx}`}
                            >
                                {/* <Box sx={{ m: "-1rem", mb: "-1.8rem" }}> */}
                                <PlaceHolder lineNumber={1} />
                                {/* </Box> */}
                            </td>
                        );
                    })}
                </tr>
            ))}
            {headerGroups.map((headerGroup: any, hIdx) => (
                <tr {...headerGroup.getHeaderGroupProps()} key={`2-${hIdx}`}>
                    {headerGroup.headers.map((column: any, idx: number) => {
                        return (
                            <td

                                {...column.getHeaderProps()}
                                style={{
                                    width: column.placeholderOf
                                        ? column.placeholderOf.width ??
                                        column.placeholderOf.minWidth
                                        : column.width ?? column.minWidth,
                                }}
                                key={`2-${hIdx}-${idx}`}
                            >
                                {/* <Box sx={{ m: "-1rem", mb: "-1.8rem" }}> */}
                                <PlaceHolder lineNumber={1} />
                                {/* </Box> */}
                            </td>
                        );
                    })}
                </tr>
            ))}
            {headerGroups.map((headerGroup: any, hIdx) => (
                <tr {...headerGroup.getHeaderGroupProps()} key={`3-${hIdx}`}>
                    {headerGroup.headers.map((column: any, idx: number) => {
                        return (
                            <td

                                {...column.getHeaderProps()}
                                // className={clsx(idx === 0 ? styles.fixed_column_header : "")}
                                style={{
                                    width: column.placeholderOf
                                        ? column.placeholderOf.width ??
                                        column.placeholderOf.minWidth
                                        : column.width ?? column.minWidth,
                                }}
                                key={`3-${hIdx}-${idx}`}
                            >
                                {/* <Box sx={{ m: "-1rem", mb: "-1.8rem" }}> */}
                                <PlaceHolder lineNumber={1} />
                                {/* </Box> */}
                            </td>
                        );
                    })}
                </tr>
            ))}
        </tbody>

    );
};

export default Loading;