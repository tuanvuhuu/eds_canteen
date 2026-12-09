import { RelativeTime, RelativeTimeProps } from '@primer/react';
import moment from 'moment';
import { useCallback, useState } from 'react';
interface IRelativeTimeViewProps extends RelativeTimeProps {

}
const RelativeTimeView = (props: IRelativeTimeViewProps) => {
    const [isShowRawData, setIsShowRawData] = useState(false);
    const toggleViewMode = useCallback(() => {
        setIsShowRawData(!isShowRawData)
    }, [isShowRawData])
    const RawData = () => {
        if(props.datetime){
            return <>{moment(props.datetime).format("HH:mm DD/MM/YYYY")}</>
        }
        if(props.date){
            return <>{moment(props.date).format("DD/MM/YYYY")}</>
        }
        return (
            <>
                
            </>
        );
    }
    return (
        <div className='cursor-pointer' onClick={toggleViewMode} >
            {isShowRawData &&
                <RawData />
            }
            {!isShowRawData &&
                <RelativeTime {...props} />
            }
        </div>
    );
};

export default RelativeTimeView;