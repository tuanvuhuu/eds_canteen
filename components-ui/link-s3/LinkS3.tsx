import { ActionList, Link, Spinner } from '@primer/react';
import { ComponentProps, useState } from 'react';
import clsx from 'clsx';
interface ILinkS3Props extends ComponentProps<typeof Link> {
    url: string
}
const LinkS3 = (props: ILinkS3Props) => {
    const { url } = props;
    const [expireLink, setExpireLink] = useState(props.url);
    const [isLoading, setIsLoading] = useState(false);
    const [isMouseEnter, setIsMouseEnter] = useState(false);

    return (
        <Link href={expireLink}
            target="_blank"
            className={clsx("d-flex", props.className)}
            onMouseEnter={() => {
                if (!isMouseEnter) {
                    setIsMouseEnter(true)
                }
            }}
        >
            {props.children}
            {(isLoading) &&
                <ActionList.LeadingVisual>
                    <Spinner size='small' className="ml-2" />
                </ActionList.LeadingVisual>
            }
        </Link>
    );
};

export default LinkS3;