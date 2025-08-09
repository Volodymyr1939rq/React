import React, {createRef, useRef} from "react";
import PostItem from "./PostItem";
import {CSSTransition, TransitionGroup} from "react-transition-group";


const PostList = ({ posts, title, remove }) => {
    const nodeRefs = useRef({});

    posts.forEach((post) => {
        if (!nodeRefs.current[post.id]) {
            nodeRefs.current[post.id] = createRef();
        }
    });

    if (!posts.length) {
        return <h1 style={{ textAlign: "center" }}>Пости не знайдені!</h1>;
    }

    return (
        <div>
            <h1 style={{ textAlign: "center" }}>{title}</h1>
            <TransitionGroup>
                {posts.map((post, index) => (
                    <CSSTransition
                        key={post.id}
                        timeout={500}
                        classNames="post"
                        nodeRef={nodeRefs.current[post.id]}
                    >
                        <div ref={nodeRefs.current[post.id]}>
                            <PostItem remove={remove} number={index + 1} post={post} />
                        </div>
                    </CSSTransition>
                ))}
            </TransitionGroup>
        </div>
    );
};

export default PostList;