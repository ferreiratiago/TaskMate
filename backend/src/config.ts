const parsePort = (value: string | undefined): number => {
  if (!value) {
    return 4000;
  }

  const port = Number.parseInt(value, 10);
  if (Number.isNaN(port) || port <= 0) {
    throw new Error(`Invalid PORT value: ${value}`);
  }

  return port;
};

export const config = {
  port: parsePort(process.env.PORT),
};
