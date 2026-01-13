import Link from 'next/link';
import axios from 'axios';

export async function getServerSideProps(ctx) {
  const { id } = ctx.query;

  try {
    const { status, data } = await axios.get(`${process.env.API_ENDPOINT}/users/${id}`, {
      headers: {
        authorization: process.env.API_TOKEN,
      },
    });

    console.log({ status, data });

    if (status === 404) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        user: data,
      },
    };
  } catch (error) {
    console.log('error:', error);
    return {
      notFound: true,
    };
  }
}

function UserPage({ user }) {
  return (
    <div>
      <div>
        <Link href="/" passHref>
          Back to home
        </Link>
      </div>
      <hr />
      <div style={{ display: 'flex' }}>
        <div>
          <div>
            <b>Username:</b> {user?.username}
          </div>

          <div>
            <b>Email:</b> {user.email}
          </div>
          <div>
            <b>Company:</b> {user.company.name}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserPage;
